"""Render the desktop wallpaper used on the laptop screen: dunes under a low sun.

Usage (Python 3.11+ with `pip install bpy pillow`):

    python scripts/render_wallpaper.py public/renders/wallpaper.webp
"""
import math
import sys
import tempfile
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector, noise
from PIL import Image

WIDTH, HEIGHT = 1600, 1000


def linear(hex_colour):
    channels = (int(hex_colour[i : i + 2], 16) / 255 for i in (1, 3, 5))
    return tuple(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels) + (1.0,)


def height(x, y):
    warp = noise.fractal(Vector((x * 0.018, y * 0.018, 0.3)), 1.0, 2.0, 2)
    t = ((x * 0.031 + y * 0.015 + warp * 0.5 + 0.62) % 1.0)
    # A long windward slope and a short slip face, rounded at the crest.
    face = 0.62
    ramp = t / face if t < face else (1 - t) / (1 - face)
    ramp = ramp * ramp * (3 - 2 * ramp) * 0.45 + ramp * 0.55
    swell = 0.95 + 0.2 * noise.noise(Vector((x * 0.03, y * 0.03, 4.0)))
    far = min(1.0, max(0.0, (y - 30) / 90))
    return ramp * 6.2 * swell * (1 + far * 0.6) + warp * 1.2 + far * 2.0


def dunes():
    columns, rows = 700, 800
    xs = np.linspace(-110, 110, columns)
    # Denser near the camera, where the detail shows.
    ys = -12 + 190 * np.linspace(0, 1, rows) ** 1.6
    vertices = [(float(x), float(y), height(float(x), float(y))) for y in ys for x in xs]
    faces = [
        (r * columns + c, r * columns + c + 1, (r + 1) * columns + c + 1, (r + 1) * columns + c)
        for r in range(rows - 1)
        for c in range(columns - 1)
    ]
    mesh = bpy.data.meshes.new("dunes")
    mesh.from_pydata(vertices, [], faces)
    mesh.polygons.foreach_set("use_smooth", [True] * len(faces))
    obj = bpy.data.objects.new("dunes", mesh)
    bpy.context.collection.objects.link(obj)

    material = bpy.data.materials.new("sand")
    material.use_nodes = True
    nodes, links = material.node_tree.nodes, material.node_tree.links
    nodes.clear()
    out = nodes.new("ShaderNodeOutputMaterial")
    sand = nodes.new("ShaderNodeBsdfPrincipled")
    sand.inputs["Roughness"].default_value = 1.0
    sand.inputs["Specular IOR Level"].default_value = 0.1
    position = nodes.new("ShaderNodeNewGeometry")
    split = nodes.new("ShaderNodeSeparateXYZ")
    links.new(position.outputs["Position"], split.inputs[0])

    def ramp(stops, source, low, high):
        remap = nodes.new("ShaderNodeMapRange")
        remap.inputs["From Min"].default_value = low
        remap.inputs["From Max"].default_value = high
        links.new(source, remap.inputs["Value"])
        node = nodes.new("ShaderNodeValToRGB")
        elements = node.color_ramp.elements
        while len(elements) < len(stops):
            elements.new(0.5)
        for element, (at, colour) in zip(elements, stops):
            element.position, element.color = at, linear(colour)
        links.new(remap.outputs["Result"], node.inputs["Fac"])
        return node.outputs["Color"]

    # Deeper earth in the foreground, paler sand further out.
    base = ramp([(0.0, "#7A4634"), (0.35, "#A9694A"), (1.0, "#D2AC7C")], split.outputs["Y"], -5, 75)
    links.new(base, sand.inputs["Base Color"])

    haze = nodes.new("ShaderNodeEmission")
    haze.inputs["Color"].default_value = linear("#B9BDC0")
    distance = nodes.new("ShaderNodeMapRange")
    distance.inputs["From Min"].default_value = 35
    distance.inputs["From Max"].default_value = 170
    distance.inputs["To Max"].default_value = 0.92
    links.new(split.outputs["Y"], distance.inputs["Value"])
    mix = nodes.new("ShaderNodeMixShader")
    links.new(distance.outputs["Result"], mix.inputs["Fac"])
    links.new(sand.outputs[0], mix.inputs[1])
    links.new(haze.outputs[0], mix.inputs[2])
    links.new(mix.outputs[0], out.inputs["Surface"])
    mesh.materials.append(material)


def main():
    target = Path(sys.argv[1])
    scale = int(sys.argv[2]) if len(sys.argv) > 2 else 100
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    dunes()

    camera = bpy.data.objects.new("camera", bpy.data.cameras.new("camera"))
    camera.location = (0, -30, 15)
    camera.rotation_euler = (math.radians(84.5), 0, 0)
    camera.data.lens = 38
    scene.collection.objects.link(camera)
    scene.camera = camera

    sun = bpy.data.objects.new("sun", bpy.data.lights.new("sun", "SUN"))
    sun.data.energy = 4.6
    sun.data.color = (1.0, 0.82, 0.62)
    sun.data.angle = math.radians(1.5)
    sun.rotation_euler = Vector((-0.9, 0.05, 0.26)).to_track_quat("Z", "Y").to_euler()
    scene.collection.objects.link(sun)

    world = bpy.data.worlds.new("sky")
    scene.world = world
    world.use_nodes = True
    nodes, links = world.node_tree.nodes, world.node_tree.links
    background = nodes["Background"]
    coords = nodes.new("ShaderNodeTexCoord")
    split = nodes.new("ShaderNodeSeparateXYZ")
    links.new(coords.outputs["Generated"], split.inputs[0])
    sky = nodes.new("ShaderNodeValToRGB")
    stops = [(0.0, "#D9CDBB"), (0.05, "#C6C7C4"), (0.13, "#8D9DAB"), (0.3, "#46586B"), (1.0, "#2B3846")]
    elements = sky.color_ramp.elements
    while len(elements) < len(stops):
        elements.new(0.5)
    for element, (at, colour) in zip(elements, stops):
        element.position, element.color = at, linear(colour)
    links.new(split.outputs["Z"], sky.inputs["Fac"])
    links.new(sky.outputs["Color"], background.inputs["Color"])
    background.inputs["Strength"].default_value = 0.9

    scene.render.engine = "CYCLES"
    scene.cycles.samples = 64
    scene.render.resolution_percentage = scale
    scene.cycles.use_denoising = True
    scene.render.resolution_x, scene.render.resolution_y = WIDTH, HEIGHT
    scene.view_settings.view_transform = "Standard"
    with tempfile.TemporaryDirectory() as folder:
        scene.render.filepath = f"{folder}/wallpaper.png"
        bpy.ops.render.render(write_still=True)
        target.parent.mkdir(parents=True, exist_ok=True)
        Image.open(scene.render.filepath).convert("RGB").save(target, quality=82, method=6)


if __name__ == "__main__":
    main()
