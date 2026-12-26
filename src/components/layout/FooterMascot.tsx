import { lazy, Suspense } from 'react';
import { useInView } from '../../lib/useInView';

const MascotCanvas = lazy(() => import('../../three/MascotCanvas'));

export function FooterMascot() {
  const { ref, inView, seen } = useInView<HTMLDivElement>(0.05);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none h-[260px] w-[420px] max-w-full sm:h-[380px] sm:w-[560px] lg:h-[460px] lg:w-[680px]"
    >
      {/* Mounted on first sight, so the mascot climbs into view as the visitor arrives. */}
      {seen && (
        <Suspense fallback={null}>
          <MascotCanvas camera={{ position: [0, 0, 5.8], fov: 35 }} fitSize={3.5} fitAxis="height" active={inView} />
        </Suspense>
      )}
    </div>
  );
}
