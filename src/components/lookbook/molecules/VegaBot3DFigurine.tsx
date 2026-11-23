import React, { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

// Exact forward-facing resting orientation (-108.0 deg Y, -0.04 X)
const RESTING_ROTATION_Y = -108.0 * (Math.PI / 180);
const RESTING_ROTATION_X = -0.04;

interface VegaBotModelProps {
  colorHex: string;
  isHovered?: boolean;
  isActive?: boolean;
}

const VegaBotModel: React.FC<VegaBotModelProps> = ({ colorHex, isHovered, isActive }) => {
  const gltf = useLoader(GLTFLoader, '/vega.glb', (loader) => {
    loader.setMeshoptDecoder(MeshoptDecoder);
  });

  const groupRef = useRef<THREE.Group>(null);

  const fitted = useMemo(() => {
    const root = gltf.scene.clone(true);
    root.rotation.y = RESTING_ROTATION_Y;
    root.rotation.x = RESTING_ROTATION_X;

    // Traverse and tint material to the bot's designated color
    root.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const originalMat = mesh.material as THREE.MeshStandardMaterial;
        const tintedMat = originalMat.clone();

        // Color & Emissive tint matching specified bot color
        const targetColor = new THREE.Color(colorHex);
        tintedMat.color = targetColor;
        tintedMat.emissive = targetColor;
        tintedMat.emissiveIntensity = 0.42;

        mesh.material = tintedMat;
      }
    });

    const box = new THREE.Box3().setFromObject(root);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = 2.0 / Math.max(size.x, size.y, size.z || 1);
    root.position.sub(center);
    root.position.y += (size.y * scale) * 0.08;

    const holder = new THREE.Group();
    holder.add(root);
    holder.scale.setScalar(scale);
    return holder;
  }, [gltf, colorHex]);

  // Subtle floating and responsive hover tilt
  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    const floatSpeed = isActive ? 2.4 : isHovered ? 2.0 : 1.4;
    const floatAmp = isActive ? 0.08 : isHovered ? 0.06 : 0.035;

    groupRef.current.position.y = Math.sin(t * floatSpeed) * floatAmp;
    groupRef.current.rotation.y = RESTING_ROTATION_Y + Math.sin(t * (floatSpeed * 0.7)) * (isHovered ? 0.12 : 0.04);
  });

  return (
    <group ref={groupRef}>
      <primitive object={fitted} />
    </group>
  );
};

interface VegaBot3DFigurineProps {
  colorHex: string;
  size?: number;
  isHovered?: boolean;
  isActive?: boolean;
}

export const VegaBot3DFigurine: React.FC<VegaBot3DFigurineProps> = ({
  colorHex,
  size = 72,
  isHovered = false,
  isActive = false,
}) => {
  return (
    <div
      className="relative flex items-center justify-center pointer-events-none select-none transition-transform duration-200"
      style={{
        width: size,
        height: size,
        transform: isActive ? 'scale(1.1)' : isHovered ? 'scale(1.05)' : 'scale(1)',
      }}
    >
      {/* Background Soft Aura */}
      <div
        className="absolute rounded-full filter blur-md transition-opacity duration-300 pointer-events-none"
        style={{
          width: size * 0.75,
          height: size * 0.75,
          backgroundColor: colorHex,
          opacity: isActive ? 0.5 : isHovered ? 0.35 : 0.18,
        }}
      />

      {/* Real-time 3D Canvas Rendering the Color-Tinted vega.glb Mascot */}
      <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-[10px] text-black/30">...</div>}>
        <Canvas
          camera={{ position: [0, 0, 4.4], fov: 36 }}
          gl={{ alpha: true, antialias: true }}
          style={{ width: '100%', height: '100%' }}
        >
          <ambientLight intensity={1.6} />
          <directionalLight position={[3, 4, 4]} intensity={2.4} />
          <directionalLight position={[-3, -2, 2]} intensity={1.1} />
          <VegaBotModel
            colorHex={colorHex}
            isHovered={isHovered}
            isActive={isActive}
          />
        </Canvas>
      </Suspense>
    </div>
  );
};
