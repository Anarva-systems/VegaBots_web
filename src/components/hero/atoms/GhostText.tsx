import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../../lib/motion';

/** The oversized word behind the mascot. Its letters rise in, then drift as the page scrolls. */
export function GhostText({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced) return;
    const update = () => {
      const progress = Math.min(window.scrollY / window.innerHeight, 1);
      node.style.transform = `translate3d(0, ${progress * 18}vh, 0) scale(${1 + progress * 0.08})`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      node.style.transform = '';
    };
  }, [reduced]);

  return (
    <div
      ref={ref}
      className="hero-ghost-text pointer-events-none absolute inset-x-0 top-[11%] flex select-none items-center justify-center whitespace-nowrap font-display uppercase leading-none tracking-[-0.02em] text-graphite opacity-[0.06] sm:top-[22%]"
      style={{ zIndex: 2 }}
      aria-hidden="true"
    >
      {[...text].map((letter, i) => (
        <span key={i} className="rise inline-block" style={{ animationDelay: `${i * 60}ms` }}>
          {letter}
        </span>
      ))}
    </div>
  );
}
