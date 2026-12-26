import { lazy, Suspense } from 'react';
import { useInView } from '../../../lib/useInView';

// three.js is large, so it loads after the headline is on screen.
const MascotCanvas = lazy(() => import('../../../three/MascotCanvas'));

export function VegaHero3D({ isMobile }: { isMobile: boolean }) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 flex select-none items-end justify-center"
      style={{ zIndex: 10, height: isMobile ? '41%' : '78%', bottom: isMobile ? '38%' : '2%' }}
    >
      <div className="relative h-full w-full max-w-3xl">
        <Suspense fallback={null}>
          <MascotCanvas
            camera={{ position: [0, 0, 5], fov: 36 }}
            fitSize={2.45}
            fitAxis="largest"
            lift={0.12}
            active={inView}
            turnOnScroll
          />
        </Suspense>
      </div>
    </div>
  );
}
