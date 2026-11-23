import React, { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

// Forward-facing resting orientation (-108.0 deg)
const RESTING_ROTATION_Y = -108.0 * (Math.PI / 180);
const RESTING_ROTATION_X = -0.04;

const MiniVegaModel: React.FC = () => {
  const gltf = useLoader(GLTFLoader, '/vega.glb', (loader) => {
    loader.setMeshoptDecoder(MeshoptDecoder);
  });

  const groupRef = useRef<THREE.Group>(null);

  const fitted = useMemo(() => {
    const root = gltf.scene.clone(true);
    root.rotation.y = RESTING_ROTATION_Y;
    root.rotation.x = RESTING_ROTATION_X;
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
  }, [gltf]);

  // Gentle idle hover breathing
  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.position.y = Math.sin(t * 1.8) * 0.07;
    groupRef.current.rotation.y = RESTING_ROTATION_Y + Math.sin(t * 1.2) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <primitive object={fitted} />
    </group>
  );
};

interface VegaCenterPieceProps {
  onSelectCaptain: () => void;
}

export const VegaCenterPiece: React.FC<VegaCenterPieceProps> = ({ onSelectCaptain }) => {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center text-center pointer-events-auto">
      {/* 3D Captain Vega Mascot Canvas */}
      <div
        role="button"
        tabIndex={0}
        onClick={onSelectCaptain}
        className="w-36 h-36 sm:w-44 sm:h-44 relative cursor-pointer group focus:outline-hidden"
        title="Captain Vega — Supreme Orchestrator"
      >
        {/* Halo Glow Ring */}
        <div className="absolute inset-2 rounded-full bg-emerald-500/15 filter blur-lg transition-transform duration-500 group-hover:scale-110" />

        <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-xs text-black/40">Loading Vega...</div>}>
          <Canvas
            camera={{ position: [0, 0, 4.2], fov: 36 }}
            gl={{ alpha: true, antialias: true }}
            style={{ width: '100%', height: '100%' }}
          >
            <ambientLight intensity={1.6} />
            <directionalLight position={[3, 4, 4]} intensity={2.4} />
            <directionalLight position={[-3, -2, 2]} intensity={1.0} />
            <MiniVegaModel />
          </Canvas>
        </Suspense>

        {/* Floating Pill Tag */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-mono font-bold uppercase tracking-wider shadow-sm flex items-center gap-1 group-hover:bg-black transition-colors">
          <span>CAPTAIN VEGA</span>
          <span className="text-amber-300">★</span>
        </div>
      </div>

      {/* Centered Serif Editorial Statement */}
      <div className="mt-4 pointer-events-none select-none max-w-xs">
        <h3 className="font-serif italic text-xl sm:text-2xl text-black tracking-tight leading-snug">
          Stay out of the loop.
        </h3>
        <p className="text-[12px] uppercase font-mono tracking-widest text-black/55 mt-1">
          Vol. 01 · 49 Sovereign Agents
        </p>
      </div>
    </div>
  );
};
