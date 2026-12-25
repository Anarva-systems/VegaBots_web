"""Render the VegaBots mascot as studio product photography.

Outputs transparent WebP files (with a soft contact shadow) that the site uses
in place of real-time WebGL:

    public/renders/hero/000.webp ...   scroll-scrubbed camera move
    public/renders/bots/<id>.webp      one product shot per bot

Usage (Python 3.11+ with `pip install bpy pillow`):

    node scripts/decode_model.mjs assets/vega.glb /tmp/vega_raw.glb
    python scripts/render_mascot.py /tmp/vega_raw.glb public/renders [--only hero|bots] [--resume]
"""
import math
import shutil
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector
from PIL import Image

HERO_FRAMES = 72
HERO_SIZE = 960
BOT_SIZE = 640

# Colour means department. Keep in step with src/data/botsData.ts.
INK = None  # leave the model's own black
SLATE = "#46586B"  # research
CLAY = "#9C5A43"  # go to market
MOSS = "#55664C"  # engineering
SAND = "#B0925C"  # operations

# id: (colour, camera azimuth offset from the front, in degrees)
BOTS = {
    "vega": (INK, 0),
    "sirius": (SLATE, -28),
    "peacock": (SLATE, 14),
    "alnair": (SLATE, 36),
    "polaris": (CLAY, -34),
    "mimosa": (CLAY, -12),
    "diphda": (CLAY, 10),
    "wasat": (CLAY, 28),
    "algorab": (CLAY, 44),
    "hamal": (MOSS, -22),
    "fomalhaut": (MOSS, 24),
    "regulus": (SAND, -18),
    "bellatrix": (SAND, 30),
}

# Hero camera path: (progress, azimuth, lens mm, aim height). The holds give the
# captions on the page a still picture to sit beside.
HERO_PATH = [
    (0.00, 0, 94, 0.00),
    (0.12, 0, 94, 0.00),
    (0.38, -36, 110, 0.0),  # push in on the eyes
    (0.50, -36, 110, 0.0),
    (0.74, 40, 100, 0.00),  # swing to the other side
    (0.84, 40, 100, 0.00),
    (1.00, 0, 94, 0.00),
]


def srgb_to_linear(hex_colour):
    def channel(i):
        c = int(hex_colour[i : i + 2], 16) / 255
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    return (channel(1), channel(3), channel(5), 1.0)


def build_scene(model_path):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=model_path)
    scene = bpy.context.scene
    mascot = next(o for o in scene.objects if o.type == "MESH")

    # The source mesh has ~1M vertices; a fifth is indistinguishable at these sizes.
    bpy.context.view_layer.objects.active = mascot
    mod = mascot.modifiers.new("decimate", "DECIMATE")
    mod.ratio = 0.2
    bpy.ops.object.modifier_apply(modifier=mod.name)

    min_z = min((mascot.matrix_world @ Vector(c)).z for c in mascot.bound_box)
    bpy.ops.mesh.primitive_plane_add(size=20, location=(0, 0, min_z - 0.002))
    bpy.context.object.is_shadow_catcher = True

    world = bpy.data.worlds.new("studio")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (0.75, 0.75, 0.74, 1)
    bg.inputs["Strength"].default_value = 0.55

    def area(name, location, energy, size):
        light = bpy.data.lights.new(name, "AREA")
        light.energy, light.size = energy, size
        obj = bpy.data.objects.new(name, light)
        scene.collection.objects.link(obj)
        obj.location = location
        obj.rotation_euler = (-Vector(location)).to_track_quat("-Z", "Y").to_euler()

    # The front of the model faces +X.
    area("key", (2.2, -1.6, 2.0), 55, 1.6)
    area("fill", (2.0, 2.2, 0.4), 14, 2.5)
    area("rim", (-2.0, 1.0, 1.6), 60, 0.8)
    area("top", (0.2, 0.0, 2.6), 20, 1.8)

    camera = bpy.data.objects.new("camera", bpy.data.cameras.new("camera"))
    scene.collection.objects.link(camera)
    scene.camera = camera

    scene.render.engine = "CYCLES"
    scene.cycles.samples = 20
    scene.cycles.use_denoising = True
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.max_bounces = 4
    scene.render.film_transparent = True
    scene.render.use_persistent_data = True
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.view_settings.view_transform = "Standard"
    return scene, mascot, camera


def add_tint_control(mascot):
    """Recolour only the dark body; the eyes and mouth keep their own colour."""
    tree = mascot.data.materials[0].node_tree
    nodes, links = tree.nodes, tree.links
    bsdf = next(n for n in nodes if n.type == "BSDF_PRINCIPLED")
    source = bsdf.inputs["Base Color"].links[0].from_socket

    luminance = nodes.new("ShaderNodeRGBToBW")
    links.new(source, luminance.inputs[0])
    mask = nodes.new("ShaderNodeMapRange")
    mask.inputs["From Min"].default_value = 0.04
    mask.inputs["From Max"].default_value = 0.25
    links.new(luminance.outputs[0], mask.inputs["Value"])

    body = nodes.new("ShaderNodeRGB")
    mix = nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    links.new(mask.outputs["Result"], mix.inputs["Factor"])
    links.new(body.outputs[0], mix.inputs["A"])
    links.new(source, mix.inputs["B"])
    links.new(mix.outputs["Result"], bsdf.inputs["Base Color"])
    return body.outputs[0]


def aim(camera, azimuth, lens, height):
    """Orbit the camera around the mascot; azimuth 0 looks at its face."""
    a = math.radians(azimuth)
    target = Vector((0, 0, height))
    camera.location = target + Vector((math.cos(a), math.sin(a), 0.06)) * 3.4
    camera.rotation_euler = (target - camera.location).to_track_quat("-Z", "Y").to_euler()
    camera.data.lens = lens


def sample_path(t):
    for (t0, *a), (t1, *b) in zip(HERO_PATH, HERO_PATH[1:]):
        if t <= t1:
            k = 0 if t1 == t0 else (t - t0) / (t1 - t0)
            k = k * k * (3 - 2 * k)  # ease in and out
            return [x + (y - x) * k for x, y in zip(a, b)]
    return list(HERO_PATH[-1][1:])


def soften_shadow(image):
    """Fade the caught shadow out before it reaches the edge of the frame.

    Shadow pixels are translucent and black; the mascot is opaque, so only the
    former are touched. Without this the page shows a hard square of shade.
    """
    px = np.asarray(image).astype(np.float32)
    h, w = px.shape[:2]
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    alpha = px[..., 3]
    shadow = (alpha < 250) & (px[..., :3].max(axis=2) < 40)
    body_rows = np.where((alpha >= 250).sum(axis=1) > w * 0.01)[0]
    floor = body_rows.max() if body_rows.size else h * 0.8
    distance = np.hypot((x - w / 2) / (w * 0.46), (y - floor) / (h * 0.16))
    falloff = np.clip((1.0 - distance) / 0.6, 0, 1)
    falloff = falloff * falloff * (3 - 2 * falloff)
    falloff *= np.clip((h - 1 - y) / (h * 0.09), 0, 1)  # close-ups reach the bottom edge
    px[..., 3] = np.where(shadow, alpha * falloff * 0.65, alpha)
    return Image.fromarray(px.astype(np.uint8), "RGBA")


def render(scene, size, out):
    scene.render.resolution_x = scene.render.resolution_y = size
    png = out.with_suffix(".png")
    scene.render.filepath = str(png)
    bpy.ops.render.render(write_still=True)
    soften_shadow(Image.open(png).convert("RGBA")).save(out, "WEBP", quality=80, method=6)
    png.unlink()


def main():
    model, out = sys.argv[1], Path(sys.argv[2]).resolve()
    only = sys.argv[sys.argv.index("--only") + 1] if "--only" in sys.argv else None
    scene, mascot, camera = build_scene(model)
    body = add_tint_control(mascot)
    own_black = (0.006, 0.006, 0.006, 1.0)

    if only in (None, "bots"):
        (out / "bots").mkdir(parents=True, exist_ok=True)
        for bot_id, (colour, azimuth) in BOTS.items():
            body.default_value = srgb_to_linear(colour) if colour else own_black
            aim(camera, azimuth, 92, 0.0)
            render(scene, BOT_SIZE, out / "bots" / f"{bot_id}.webp")
            print("bot", bot_id, flush=True)

    if only in (None, "hero"):
        (out / "hero").mkdir(parents=True, exist_ok=True)
        body.default_value = own_black
        rendered = {}  # the holds repeat one camera position; render it once
        for i in range(HERO_FRAMES):
            view = tuple(round(v, 3) for v in sample_path(i / (HERO_FRAMES - 1)))
            path = out / "hero" / f"{i:03d}.webp"
            if "--resume" in sys.argv and path.exists():
                rendered.setdefault(view, path)
            elif view in rendered:
                shutil.copyfile(rendered[view], path)
            else:
                aim(camera, *view)
                render(scene, HERO_SIZE, path)
                rendered[view] = path
            print("hero", i, flush=True)


if __name__ == "__main__":
    main()
