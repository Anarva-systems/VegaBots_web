import type { CSSProperties } from 'react';

/** Delay for one step of a scene, in milliseconds. */
export const at = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

export function Cursor({ fill, className, style }: { fill: string; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 16 20" className={`h-5 w-4 ${className ?? ''}`} style={style}>
      <path d="M1 1v15l4-3.6 2.6 6 3-1.3-2.6-5.9 5.4-.4L1 1Z" fill={fill} stroke="#fff" strokeWidth="1.3" />
    </svg>
  );
}
