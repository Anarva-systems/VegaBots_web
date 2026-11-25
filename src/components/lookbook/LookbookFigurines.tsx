import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Canvas, useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { ALL_BOTS } from '../../data/botsData';

const MODEL_URL = '/vega.glb';
const SPRITE_SIZE = 256;

// Same forward-facing resting pose used everywhere else on the site.
const RESTING_ROTATION_Y = -108.0 * (Math.PI / 180);
const RESTING_ROTATION_X = -0.04;

const FigurineSpritesContext = createContext<Record<string, string>>({});

/** Cached transparent PNG for a bot colour (or 'original' for the untinted model). */
export const useFigurineSprite = (key: string): string | undefined =>
  useContext(FigurineSpritesContext)[key];

interface FigurineSpritesProps {
  children: React.ReactNode;
}

/**
 * Bakes one transparent figurine image per colour from a single WebGL context.
 * The lookbook then renders plain <img> elements, so dozens of bots cost one
 * canvas and no per-frame WebGL work instead of one canvas each.
 */
export const FigurineSprites: React.FC<FigurineSpritesProps> = ({ children }) => {
  const [sprites, setSprites] = useState<Record<string, string>>({});
  const handleBake = useCallback((key: string, url: string) => {
    setSprites((prev) => (prev[key] === url ? prev : { ...prev, [key]: url }));
  }, []);

  return (
    <FigurineSpritesContext.Provider value={sprites}>
      {children}
      <SpriteBaker onBake={handleBake} />
    </FigurineSpritesContext.Provider>
  );
};

const SpriteBaker: React.FC<{ onBake: (key: string, url: string) => void }> = ({ onBake }) => (
  <div
    aria-hidden="true"
    className="fixed top-0 pointer-events-none"
    style={{
      left: -SPRITE_SIZE * 2,
      width: SPRITE_SIZE,
      height: SPRITE_SIZE,
      opacity: 0,
      zIndex: -1,
    }}
  >
    <Canvas
      frameloop="never"
      dpr={1}
      camera={{ position: [0, 0, 4.4], fov: 36 }}
      gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
      style={{ width: SPRITE_SIZE, height: SPRITE_SIZE }}
    >
      <ambientLight intensity={1.6} />
      <directionalLight position={[3, 4, 4]} intensity={2.4} />
      <directionalLight position={[-3, -2, 2]} intensity={1.1} />
      <React.Suspense fallback={null}>
        <Capture onBake={onBake} />
      </React.Suspense>
    </Canvas>
  </div>
);

const Capture: React.FC<{ onBake: (key: string, url: string) => void }> = ({ onBake }) => {
  const gltf = useLoader(GLTFLoader, MODEL_URL, (loader) => {
    loader.setMeshoptDecoder(MeshoptDecoder);
  });
  const { gl, scene, camera } = useThree();

  useEffect(() => {
    let cancelled = false;
    let timer = 0;

    const colours = Array.from(new Set(ALL_BOTS.map((bot) => bot.colorHex)));
    const targets: Array<{ key: string; tint?: string }> = [
      { key: 'original' },
      ...colours.map((hex) => ({ key: hex, tint: hex })),
    ];

    const bake = ({ tint }: { tint?: string }): string => {
      const root = gltf.scene.clone(true);
      root.rotation.set(RESTING_ROTATION_X, RESTING_ROTATION_Y, 0);

      const box = new THREE.Box3().setFromObject(root);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const scale = 2.0 / Math.max(size.x, size.y, size.z || 1);
      root.position.sub(center);
      root.position.y += size.y * scale * 0.08;

      const holder = new THREE.Group();
      holder.add(root);
      holder.scale.setScalar(scale);

      const tinted = tint ? tintMaterials(root, tint) : [];
      scene.add(holder);
      gl.setClearColor(0x000000, 0);
      gl.clear();
      gl.render(scene, camera);
      const url = gl.domElement.toDataURL('image/png');
      scene.remove(holder);
      tinted.forEach((material) => material.dispose());
      return url;
    };

    // Bake one image at a time so the page stays responsive.
    let index = 0;
    const step = () => {
      if (cancelled || index >= targets.length) return;
      const target = targets[index];
      index += 1;
      try {
        onBake(target.key, bake(target));
      } catch {
        // A failed bake leaves the CSS fallback in place.
      }
      timer = window.setTimeout(step, 20);
    };

    timer = window.setTimeout(step, 40);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [gltf, gl, scene, camera, onBake]);

  return null;
};

function tintMaterials(root: THREE.Object3D, hex: string): THREE.Material[] {
  const colour = new THREE.Color(hex);
  const created: THREE.Material[] = [];

  root.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (!mesh.isMesh) return;

    const tint = (source: THREE.Material): THREE.Material => {
      const material = source.clone();
      if (material instanceof THREE.MeshStandardMaterial) {
        material.color.copy(colour);
        material.emissive.copy(colour);
        material.emissiveIntensity = 0.42;
      }
      created.push(material);
      return material;
    };

    mesh.material = Array.isArray(mesh.material)
      ? mesh.material.map(tint)
      : tint(mesh.material);
  });

  return created;
}
