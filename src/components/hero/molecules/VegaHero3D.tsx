import React, { Suspense, useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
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

  const groupRef = useRef<THREE.Group>(null);

  // Dynamic mouse pace & spring-back physics state
  const physics = useRef({
    currentSpin: 0,
    velocity: 0,
    targetTiltX: 0,
    currentTiltX: 0,
    lastX: 0,
    lastTime: performance.now(),
    isInitialized: false,
    isMoving: false,
    stopTimer: 0 as unknown as number,
  });

  const fitted = useMemo(() => {
    const root = gltf.scene.clone(true);
    // Fixed base orientation
    root.rotation.y = RESTING_ROTATION_Y;
    root.rotation.x = RESTING_ROTATION_X;
    const box = new THREE.Box3().setFromObject(root);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    // Scaled to 2.45 for prominent hero mascot presence
    const scale = 2.45 / Math.max(size.x, size.y, size.z || 1);
    root.position.sub(center);
    root.position.y += (size.y * scale) * 0.12;
    const holder = new THREE.Group();
    holder.add(root);
    holder.scale.setScalar(scale);
    return holder;
  }, [gltf]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      const p = physics.current;

      if (!p.isInitialized) {
        p.lastX = e.clientX;
        p.lastTime = now;
        p.isInitialized = true;
        return;
      }

      const dt = Math.max(8, now - p.lastTime);
      const dx = e.clientX - p.lastX;
      p.lastX = e.clientX;
      p.lastTime = now;

      // Calculate mouse pace (speed in px/ms)
      const paceX = dx / dt;
      // Impart rotational momentum proportional to mouse pace
      p.velocity += paceX * 0.042;
      // Clamp maximum angular velocity for comfortable visual dynamics
      p.velocity = Math.max(-2.5, Math.min(2.5, p.velocity));

      // Subtle vertical tilt response
      const normalizedY = -(e.clientY / window.innerHeight) * 2 + 1;
      p.targetTiltX = normalizedY * 0.08;

      p.isMoving = true;
      window.clearTimeout(p.stopTimer);
      // When the cursor stops moving for 70ms, begin smooth spring-back reset
      p.stopTimer = window.setTimeout(() => {
        p.isMoving = false;
        p.targetTiltX = 0;
      }, 70);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.clearTimeout(physics.current.stopTimer);
    };
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const p = physics.current;

    if (p.isMoving) {
      // Spinning driven by mouse movement pace
      p.currentSpin += p.velocity * Math.min(1, delta * 15);
      // Gentle friction while moving
      p.velocity *= Math.pow(0.88, delta * 60);
    } else {
      // Cursor has stopped: smoothly decay velocity and spring back to exact original state (0)
      p.velocity *= Math.pow(0.35, delta * 60);
      const returnSpeed = Math.min(1, delta * 4.8);
      p.currentSpin += (0 - p.currentSpin) * returnSpeed;
      if (Math.abs(p.currentSpin) < 0.0005) {
        p.currentSpin = 0;
      }
    }

    // Smooth return for vertical tilt
    p.currentTiltX += (p.targetTiltX - p.currentTiltX) * Math.min(1, delta * 5.0);

    groupRef.current.rotation.y = p.currentSpin;
    groupRef.current.rotation.x = p.currentTiltX;
  });

  return (
    <group ref={groupRef}>
      <primitive object={fitted} />
    </group>
  );
};

export const VegaHero3D: React.FC<VegaHero3DProps> = ({
  modelUrl = '/vega.glb',
  isMobile,
}) => {
  return (
    <div
      className="absolute inset-x-0 bottom-0 select-none flex items-end justify-center pointer-events-none"
      style={{
        zIndex: 10,
        height: isMobile ? '60%' : '78%',
        bottom: isMobile ? '20%' : '2%',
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
