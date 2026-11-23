import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const TAU = Math.PI * 2;

interface RigState {
  pointer: { x: number; y: number };
  dragging: boolean;
  spin: number;
  velocity: number;
}

/** Placeholder Vega, used until /vega.glb exists. */
const PlaceholderVega: React.FC = () => (
  <group>
    <mesh scale={[1.25, 1.05, 1.05]}>
      <sphereGeometry args={[1, 48, 48]} />
      <meshStandardMaterial color="#C9D1FF" roughness={0.45} />
    </mesh>
    <mesh position={[0, 0.05, 0.78]} scale={[0.95, 0.62, 0.45]}>
      <sphereGeometry args={[1, 48, 48]} />
      <meshStandardMaterial color="#1B1D22" roughness={0.3} />
    </mesh>
    <mesh position={[-0.36, 0.1, 1.17]}>
      <sphereGeometry args={[0.12, 24, 24]} />
      <meshBasicMaterial color="#FFFFFF" />
    </mesh>
    <mesh position={[0.36, 0.1, 1.17]}>
      <sphereGeometry args={[0.12, 24, 24]} />
      <meshBasicMaterial color="#FFFFFF" />
    </mesh>
    <mesh position={[0, 1.25, 0]}>
      <cylinderGeometry args={[0.04, 0.04, 0.45, 12]} />
      <meshStandardMaterial color="#1B1D22" />
    </mesh>
    <mesh position={[0, 1.55, 0]}>
      <sphereGeometry args={[0.1, 20, 20]} />
      <meshBasicMaterial color="#FFFFFF" />
    </mesh>
  </group>
);

/** Loads your Vega model, centres it and scales it to fit the stage. */
const GlbVega: React.FC<{ url: string }> = ({ url }) => {
  const gltf = useLoader(GLTFLoader, url, (loader) => {
    loader.setMeshoptDecoder(MeshoptDecoder);
  });
  const fitted = useMemo(() => {
    const root = gltf.scene.clone(true);
    // Face directly toward the viewer/screen (-108.0 degrees)
    root.rotation.y = -108.0 * (Math.PI / 180);
    root.rotation.x = -0.04;
    const box = new THREE.Box3().setFromObject(root);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = 2.1 / Math.max(size.x, size.y, size.z || 1);
    root.position.sub(center);
    const holder = new THREE.Group();
    holder.add(root);
    holder.scale.setScalar(scale);
    return holder;
  }, [gltf]);
  return <primitive object={fitted} />;
};

/** The face follows the pointer. Dragging spins Vega, and it turns back to face you on release. */
const Rig: React.FC<{ state: React.MutableRefObject<RigState>; reduce: boolean; children: React.ReactNode }> = ({
  state,
  reduce,
  children,
}) => {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const s = state.current;

    if (!s.dragging) {
      if (!reduce && Math.abs(s.velocity) > 0.0004) {
        s.spin += s.velocity;
        s.velocity *= 0.95;
      } else {
        s.velocity = 0;
        const rest = Math.round(s.spin / TAU) * TAU;
        s.spin += (rest - s.spin) * Math.min(1, delta * 4);
      }
    }

    const targetY = s.pointer.x * 0.7 + s.spin;
    const targetX = -s.pointer.y * 0.4;
    const k = Math.min(1, delta * 8);
    g.rotation.y += (targetY - g.rotation.y) * k;
    g.rotation.x += (targetX - g.rotation.x) * k;
  });

  return <group ref={group}>{children}</group>;
};

class ModelBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <PlaceholderVega /> : this.props.children;
  }
}

async function modelExists(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { method: 'HEAD' });
    const type = res.headers.get('content-type') ?? '';
    // Dev servers and SPA hosts answer missing files with index.html, so check the type too.
    return res.ok && !type.includes('text/html');
  } catch {
    return false;
  }
}

export const Vega3D: React.FC<{ modelSrc: string; reduce: boolean }> = ({ modelSrc, reduce }) => {
  const state = useRef<RigState>({ pointer: { x: 0, y: 0 }, dragging: false, spin: 0, velocity: 0 });
  const lastX = useRef(0);
  const [hasModel, setHasModel] = useState(false);

  useEffect(() => {
    let alive = true;
    modelExists(modelSrc).then((ok) => alive && setHasModel(ok));
    return () => {
      alive = false;
    };
  }, [modelSrc]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      state.current.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      state.current.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);

  const down = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    state.current.dragging = true;
    state.current.velocity = 0;
    lastX.current = e.clientX;
  };
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!state.current.dragging) return;
    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;
    const delta = dx * 0.012;
    state.current.spin += delta;
    state.current.velocity = delta;
  };
  const up = () => {
    state.current.dragging = false;
  };

  return (
    <div
      className="w-full h-full cursor-grab active:cursor-grabbing select-none"
      style={{ touchAction: 'pan-y' }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      role="img"
      aria-label="3D model of Vega. It looks toward your pointer. Drag sideways to spin it."
    >
      <Canvas camera={{ position: [0, 0, 7], fov: 35 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={1.1} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} />
        <directionalLight position={[-4, -1, 2]} intensity={0.6} />
        <Rig state={state} reduce={reduce}>
          {hasModel ? (
            <ModelBoundary>
              <Suspense fallback={<PlaceholderVega />}>
                <GlbVega url={modelSrc} />
              </Suspense>
            </ModelBoundary>
          ) : (
            <PlaceholderVega />
          )}
        </Rig>
      </Canvas>
    </div>
  );
};

export default Vega3D;
