import { Component, Suspense, useEffect, useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { useReducedMotion } from '../lib/motion';

const MODEL_URL = '/vega.glb';
// The angle at which the model faces the camera.
const RESTING_ROTATION_Y = -108 * (Math.PI / 180);
const RESTING_ROTATION_X = -0.04;

export interface MascotProps {
  camera: { position: [number, number, number]; fov: number };
  /** Size of the model along `fitAxis`, in scene units. */
  fitSize: number;
  fitAxis: 'largest' | 'height';
  /** Raises the model by this fraction of its fitted height. */
  lift?: number;
  /** Stops drawing while the canvas is off screen. */
  active: boolean;
  /** Turns the mascot away as the page scrolls past the first screen. */
  turnOnScroll?: boolean;
}

function Model({ fitSize, fitAxis, lift = 0, turnOnScroll }: Omit<MascotProps, 'camera' | 'active'>) {
  const gltf = useLoader(GLTFLoader, MODEL_URL, (loader) => {
    loader.setMeshoptDecoder(MeshoptDecoder);
  });
  const reduced = useReducedMotion();
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0, moved: false });
  const clock = useRef(0);
  const appear = useRef(reduced ? 1 : 0);

  const fitted = useMemo(() => {
    const root = gltf.scene.clone(true);
    root.rotation.set(RESTING_ROTATION_X, RESTING_ROTATION_Y, 0);
    const box = new THREE.Box3().setFromObject(root);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = fitSize / (fitAxis === 'height' ? size.y : Math.max(size.x, size.y, size.z));
    root.position.sub(center);
    root.position.y += size.y * scale * lift;
    const holder = new THREE.Group();
    holder.add(root);
    holder.scale.setScalar(scale);
    return holder;
  }, [gltf, fitSize, fitAxis, lift]);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      pointer.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: (event.clientY / window.innerHeight) * 2 - 1,
        moved: true,
      };
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useFrame((_, delta) => {
    const node = group.current;
    if (!node || reduced) return;
    const step = Math.min(delta, 0.05);
    clock.current += step;
    const t = clock.current;
    const { x, y, moved } = pointer.current;
    // Without a mouse the mascot looks around on its own.
    let turn = moved ? x * 0.5 : Math.sin(t * 0.55) * 0.28;
    if (turnOnScroll) turn += Math.min(window.scrollY / window.innerHeight, 1) * 0.9;
    appear.current = THREE.MathUtils.damp(appear.current, 1, 3.2, step);

    node.rotation.y = THREE.MathUtils.damp(node.rotation.y, turn, 4, step);
    node.rotation.x = THREE.MathUtils.damp(node.rotation.x, moved ? y * 0.14 : 0, 4, step);
    node.position.y = (appear.current - 1) * 0.9 + Math.sin(t * 1.5) * 0.028;
  });

  return (
    <group ref={group} position-y={reduced ? 0 : -0.9}>
      <primitive object={fitted} />
    </group>
  );
}

class Fallback extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    // No WebGL, or the model did not load: show the still render instead.
    return this.state.failed ? (
      <img src="/renders/team/ink.webp" alt="" className="mx-auto h-full object-contain" />
    ) : (
      this.props.children
    );
  }
}

export default function MascotCanvas({ camera, active, ...model }: MascotProps) {
  const reduced = useReducedMotion();

  return (
    <Fallback>
      <Canvas
        camera={camera}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]}
        frameloop={reduced ? 'demand' : active ? 'always' : 'never'}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[4, 5, 5]} intensity={2.5} />
        <directionalLight position={[-4, -2, 2]} intensity={1.1} />
        <Suspense fallback={null}>
          <Model {...model} />
        </Suspense>
      </Canvas>
    </Fallback>
  );
}
