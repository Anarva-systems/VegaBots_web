import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

interface VegaLogo3DProps {
  size?: number;
  modelUrl?: string;
}

const LOGO_RESTING_ROTATION_Y = -108.0 * (Math.PI / 180);
const LOGO_RESTING_ROTATION_X = -0.04;

const MiniModel: React.FC<{ url: string; isHovered: boolean }> = ({ url, isHovered }) => {
  const gltf = useLoader(GLTFLoader, url, (loader) => {
    loader.setMeshoptDecoder(MeshoptDecoder);
  });

  const groupRef = useRef<THREE.Group>(null);
  const spinRef = useRef({ spin: 0, targetSpin: 0 });

  const fitted = useMemo(() => {
    const root = gltf.scene.clone(true);
    root.rotation.y = LOGO_RESTING_ROTATION_Y;
    root.rotation.x = LOGO_RESTING_ROTATION_X;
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

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const s = spinRef.current;
    if (isHovered) {
      s.targetSpin += delta * 2.8;
    } else {
      s.targetSpin += (0 - s.targetSpin) * Math.min(1, delta * 4.0);
    }
    s.spin += (s.targetSpin - s.spin) * Math.min(1, delta * 8.0);
    groupRef.current.rotation.y = s.spin;
  });

  return (
    <group ref={groupRef}>
      <primitive object={fitted} />
    </group>
  );
};

export const VegaLogo3D: React.FC<VegaLogo3DProps> = ({
  size = 40,
  modelUrl = '/vega.glb',
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative flex items-center justify-center rounded-full bg-black/40 border border-white/15 hover:border-emerald-400/50 transition-all shadow-inner overflow-hidden cursor-pointer group"
      style={{ width: size, height: size }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      title="Vega - Home"
    >
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center bg-black/60">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
        }
      >
        <Canvas
          camera={{ position: [0, 0, 4.5], fov: 32 }}
          gl={{ alpha: true, antialias: true }}
          style={{ width: '100%', height: '100%' }}
        >
          <ambientLight intensity={1.8} />
          <directionalLight position={[3, 4, 4]} intensity={2.6} />
          <directionalLight position={[-3, -1, 2]} intensity={1.2} />
          <MiniModel url={modelUrl} isHovered={isHovered} />
        </Canvas>
      </Suspense>
    </div>
  );
};
