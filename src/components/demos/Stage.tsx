import { useState, type ReactNode } from 'react';
import { useInView } from '../../lib/useInView';

/** A short scene that plays once when it comes into view, and again on request. */
export function Stage({ label, children }: { label: string; children: ReactNode }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.45);
  const [run, setRun] = useState(0);

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl bg-stage">
      <div key={run} role="img" aria-label={label} className={`demo h-[340px] sm:h-[380px] ${seen ? 'play' : ''}`}>
        {children}
      </div>
      <div className="flex justify-end p-3 motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setRun((n) => n + 1)}
          className="min-h-9 rounded-full border border-graphite/20 bg-white px-3 text-xs font-semibold transition-colors hover:border-graphite"
        >
          Replay
        </button>
      </div>
    </div>
  );
}
