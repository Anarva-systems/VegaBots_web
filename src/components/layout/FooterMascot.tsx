import React, { Suspense, useMemo } from 'react';
import { Canvas, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const MODEL_URL = '/vega.glb';
const RESTING_ROTATION_Y = -108.0 * (Math.PI / 180);
const RESTING_ROTATION_X = -0.04;

const FooterVegaModel: React.FC = () => {
  const gltf = useLoader(GLTFLoader, MODEL_URL, (loader) => {
    loader.setMeshoptDecoder(MeshoptDecoder);
  });

  const fitted = useMemo(() => {
    const root = gltf.scene.clone(true);
    root.rotation.y = RESTING_ROTATION_Y;
    root.rotation.x = RESTING_ROTATION_X;
    const box = new THREE.Box3().setFromObject(root);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    // Fit by height so the model fills the canvas vertically; the model is deeper than it is tall.
    const scale = 3.5 / Math.max(size.y, 0.0001);
    root.position.sub(center);
    const holder = new THREE.Group();
    holder.add(root);
    holder.scale.setScalar(scale);
    return holder;
  }, [gltf]);

  return <primitive object={fitted} />;
};

export const FooterMascot: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none h-[260px] w-[420px] max-w-full sm:h-[380px] sm:w-[560px] lg:h-[460px] lg:w-[680px]"
  >
    <Canvas
      camera={{ position: [0, 0, 5.8], fov: 35 }}
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 2]}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={1.4} />
      <directionalLight position={[4, 5, 5]} intensity={2.4} />
      <directionalLight position={[-4, -2, 2]} intensity={1.0} />
      <Suspense fallback={null}>
        <FooterVegaModel />
      </Suspense>
    </Canvas>
  </div>
);
