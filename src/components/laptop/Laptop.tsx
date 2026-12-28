import { useEffect, useRef, useState, type ReactNode, type Ref } from 'react';

/** Below this width the screen zooms in on the Notch so its text stays readable. */
const COMPACT_BELOW = 560;
const STAGE_W = 800;
const STAGE_H = 500;
const COMPACT_W = 470;
const COMPACT_H = 520;

/** A laptop drawn in CSS. The screen is laid out at a fixed size and scaled to fit. */
export function Laptop({ lidRef, children }: { lidRef: Ref<HTMLDivElement>; children: (compact: boolean) => ReactNode }) {
  const screen = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(STAGE_W);

  useEffect(() => {
    const node = screen.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const compact = width < COMPACT_BELOW;
  const scale = width / (compact ? COMPACT_W : STAGE_W);

  return (
    <div className="relative [perspective:1800px]">
      <div
        ref={lidRef}
        className="relative mx-[4%] origin-bottom rounded-t-[20px] bg-gradient-to-b from-[#33333B] to-[#121216] p-[8px] pb-[13px] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_0_0_1px_rgba(255,255,255,0.08),0_0_0_1px_#8E8C86] sm:p-[11px] sm:pb-[19px]"
      >
        <div
          ref={screen}
          className={`relative overflow-hidden rounded-[7px] bg-stage ${compact ? 'aspect-[10/11] short:aspect-[4/3]' : 'aspect-[16/10]'}`}
        >
          <div
            className="absolute left-1/2 top-0 origin-top"
            style={{ width: STAGE_W, height: compact ? COMPACT_H : STAGE_H, marginLeft: -STAGE_W / 2, transform: `scale(${scale})` }}
          >
            {children(compact)}
          </div>
          {/* A faint reflection across the glass. */}
          <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.07),rgba(255,255,255,0)_38%)]" />
        </div>
      </div>
      <div className="relative h-3 rounded-b-[18px] rounded-t-[2px] bg-gradient-to-b from-[#ECEAE5] via-[#CBC8C1] to-[#98958E] shadow-[inset_0_1px_0_#fff] sm:h-[18px]">
        <span className="absolute left-1/2 top-0 h-1.5 w-[15%] -translate-x-1/2 rounded-b-xl bg-gradient-to-b from-[#97948C] to-[#BDBAB2] sm:h-2" />
      </div>
      <span className="pointer-events-none absolute inset-x-[5%] -bottom-3 -z-10 h-6 rounded-[50%] bg-graphite/40 blur-xl" />
    </div>
  );
}
