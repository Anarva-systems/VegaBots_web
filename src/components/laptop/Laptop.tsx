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
    <div className="[perspective:1800px]">
      <div
        ref={lidRef}
        className="relative mx-[4%] origin-bottom rounded-t-[18px] border-[8px] border-b-[12px] border-graphite bg-graphite sm:border-[11px] sm:border-b-[18px]"
      >
        <div
          ref={screen}
          className={`relative overflow-hidden rounded-[6px] bg-stage ${compact ? 'aspect-[10/11] short:aspect-[4/3]' : 'aspect-[16/10]'}`}
        >
          <div
            className="absolute left-1/2 top-0 origin-top"
            style={{ width: STAGE_W, height: compact ? COMPACT_H : STAGE_H, marginLeft: -STAGE_W / 2, transform: `scale(${scale})` }}
          >
            {children(compact)}
          </div>
        </div>
      </div>
      <div className="relative h-3 rounded-b-[14px] bg-[#C9C7C0] shadow-[0_18px_30px_-18px_rgba(30,30,36,0.55)] sm:h-4">
        <span className="absolute left-1/2 top-0 h-1.5 w-[16%] -translate-x-1/2 rounded-b-lg bg-[#AFADA5] sm:h-2" />
      </div>
    </div>
  );
}
