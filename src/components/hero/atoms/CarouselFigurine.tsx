import React, { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { Role } from '../types';

interface CarouselFigurineProps {
  src: string;
  alt: string;
  role: Role;
  isMobile: boolean;
  onClickCenter?: () => void;
}

const ModelView: React.FC<{ url: string; isCenter: boolean }> = ({ url, isCenter }) => {
  const gltf = useLoader(GLTFLoader, url, (loader) => {
    loader.setMeshoptDecoder(MeshoptDecoder);
  });

  const groupRef = useRef<THREE.Group>(null);

  const fitted = useMemo(() => {
    const root = gltf.scene.clone(true);
    // Face directly toward the viewer/screen (-108.0 degrees)
    root.rotation.y = -108.0 * (Math.PI / 180);
    root.rotation.x = -0.04;
    const box = new THREE.Box3().setFromObject(root);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = 1.85 / Math.max(size.x, size.y, size.z || 1);
    root.position.sub(center);
    // Align gracefully
    root.position.y += (size.y * scale) * 0.12;
    const holder = new THREE.Group();
    holder.add(root);
    holder.scale.setScalar(scale);
    return holder;
  }, [gltf]);

  // Gentle idle rotation when in center
  useFrame((_, delta) => {
    if (groupRef.current && isCenter) {
      groupRef.current.rotation.y += delta * 0.45;
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={fitted} />
    </group>
  );
};

export const CarouselFigurine: React.FC<CarouselFigurineProps> = ({
  src,
  alt,
  role,
  isMobile,
  onClickCenter,
}) => {
  let transform = 'translateX(-50%) scale(1)';
  let filter = 'none';
  let opacity = 1;
  let zIndex = 5;
  let left = '50%';
  let height = isMobile ? '12%' : '20%';
  let bottom: string | number = isMobile ? '34%' : '14%';

  if (role === 'center') {
    transform = `translateX(-50%) scale(${isMobile ? 1.05 : 1.15})`;
    filter = 'none';
    opacity = 1;
    zIndex = 20;
    left = '50%';
    height = isMobile ? '52%' : '72%';
    bottom = isMobile ? '24%' : '6%';
  } else if (role === 'left') {
    transform = 'translateX(-50%) scale(1)';
    filter = 'blur(2px)';
    opacity = 0.85;
    zIndex = 10;
    left = isMobile ? '20%' : '30%';
    height = isMobile ? '14%' : '24%';
    bottom = isMobile ? '34%' : '14%';
  } else if (role === 'right') {
    transform = 'translateX(-50%) scale(1)';
    filter = 'blur(2px)';
    opacity = 0.85;
    zIndex = 10;
    left = isMobile ? '80%' : '70%';
    height = isMobile ? '14%' : '24%';
    bottom = isMobile ? '34%' : '14%';
  } else if (role === 'back') {
    transform = 'translateX(-50%) scale(1)';
    filter = 'blur(4px)';
    opacity = 1;
    zIndex = 5;
    left = '50%';
    height = isMobile ? '11%' : '18%';
    bottom = isMobile ? '34%' : '14%';
  }

  const isGlb = src.toLowerCase().endsWith('.glb');

  return (
    <div
      className="absolute select-none"
      style={{
        aspectRatio: '0.6 / 1',
        left,
        bottom,
        height,
        transform,
        filter,
        opacity,
        zIndex,
        transition:
          'transform 650ms cubic-bezier(0.4,0,0.2,1), filter 650ms cubic-bezier(0.4,0,0.2,1), opacity 650ms cubic-bezier(0.4,0,0.2,1), left 650ms cubic-bezier(0.4,0,0.2,1), bottom 650ms cubic-bezier(0.4,0,0.2,1), height 650ms cubic-bezier(0.4,0,0.2,1)',
        willChange: 'transform, filter, opacity, left',
      }}
      onClick={role !== 'center' ? onClickCenter : undefined}
      role={role !== 'center' ? 'button' : undefined}
      tabIndex={role !== 'center' ? 0 : undefined}
      aria-label={role !== 'center' ? `Select ${alt}` : undefined}
    >
      {isGlb ? (
        <div className="w-full h-full relative pointer-events-none">
          <Suspense fallback={null}>
            <Canvas
              camera={{ position: [0, 0, 5], fov: 38 }}
              gl={{ alpha: true, antialias: true }}
              style={{ width: '100%', height: '100%' }}
            >
              <ambientLight intensity={1.4} />
              <directionalLight position={[4, 5, 5]} intensity={2.6} />
              <directionalLight position={[-4, -2, 2]} intensity={1.2} />
              <ModelView url={src} isCenter={role === 'center'} />
            </Canvas>
          </Suspense>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          draggable={false}
          className="w-full h-full object-contain pointer-events-none drop-shadow-2xl"
          style={{
            objectFit: 'contain',
            objectPosition: 'bottom center',
          }}
        />
      )}
    </div>
  );
};
