import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { site } from '../downloads';

// Three.js is large, so it loads only when this section is near the screen.
const Vega3D = lazy(() => import('../components/Vega3D'));

export const VegaSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  const reduce = useReducedMotion() ?? false;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: '400px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="meet-vega"
      ref={ref}
      className="w-full bg-[#11141A] text-white px-6 sm:px-10 lg:px-16 py-16 sm:py-24 border-b border-white/10 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">Interactive 3D Mascot</span>
          <h2 className="mt-2 font-display-expanded text-3xl sm:text-5xl text-white">Meet Vega</h2>
          <p className="mt-5 font-body text-lg leading-relaxed text-white/85 max-w-md">
            Move your pointer and Vega looks at you. Drag sideways to spin it around.
          </p>
        </div>
        <div className="h-[380px] sm:h-[480px] lg:h-[560px] border border-white/15 bg-[#171B22] rounded-lg overflow-hidden shadow-2xl relative">
          {near && (
            <Suspense fallback={null}>
              <Vega3D modelSrc={site.modelSrc} reduce={reduce} />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  );
};
