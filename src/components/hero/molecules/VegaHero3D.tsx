import React, { Suspense, useMemo } from 'react';
import { Canvas, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

interface VegaHero3DProps {
  modelUrl?: string;
  isMobile: boolean;
}

// Exact forward-facing resting orientation matching the user's reference screenshot (-108 degrees)
const RESTING_ROTATION_Y = -108.0 * (Math.PI / 180);
const RESTING_ROTATION_X = -0.04;

const VegaModel: React.FC<{ url: string }> = ({ url }) => {
  const gltf = useLoader(GLTFLoader, url, (loader) => {
    loader.setMeshoptDecoder(MeshoptDecoder);
  });

  const fitted = useMemo(() => {
    const root = gltf.scene.clone(true);
    root.rotation.y = RESTING_ROTATION_Y;
    root.rotation.x = RESTING_ROTATION_X;
    const box = new THREE.Box3().setFromObject(root);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    // Scaled to 2.45 for prominent hero mascot presence
    const scale = 2.45 / Math.max(size.x, size.y, size.z || 1);
    root.position.sub(center);
    root.position.y += size.y * scale * 0.12;
    const holder = new THREE.Group();
    holder.add(root);
    holder.scale.setScalar(scale);
    return holder;
  }, [gltf]);

  return <primitive object={fitted} />;
};

export const VegaHero3D: React.FC<VegaHero3DProps> = ({
  modelUrl = '/vega.glb',
  isMobile,
}) => {
  return (
    <div
      className="hero-mascot-enter absolute inset-x-0 bottom-0 select-none flex items-end justify-center pointer-events-none"
      style={{
        zIndex: 10,
        height: isMobile ? '41%' : '78%',
        bottom: isMobile ? '38%' : '2%',
      }}
    >
      <div className="w-full h-full max-w-3xl relative pointer-events-none">
        <Suspense fallback={null}>
          <Canvas
            camera={{ position: [0, 0, 5], fov: 36 }}
            gl={{ alpha: true, antialias: true }}
            style={{ width: '100%', height: '100%' }}
          >
            <ambientLight intensity={1.5} />
            <directionalLight position={[4, 5, 5]} intensity={2.6} />
            <directionalLight position={[-4, -2, 2]} intensity={1.2} />
            <VegaModel url={modelUrl} />
          </Canvas>
        </Suspense>
      </div>
    </div>
  );
};
