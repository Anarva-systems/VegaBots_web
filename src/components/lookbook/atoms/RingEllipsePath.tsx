import React from 'react';

interface RingEllipsePathProps {
  rx: number;
  ry: number;
}

export const RingEllipsePath: React.FC<RingEllipsePathProps> = ({ rx, ry }) => {
  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
      <svg
        className="w-full h-full overflow-visible"
        viewBox={`-${rx + 40} -${ry + 40} ${(rx + 40) * 2} ${(ry + 40) * 2}`}
      >
        <defs>
          <linearGradient id="orbit-glint" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.04" />
            <stop offset="48%" stopColor="#000000" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#000000" stopOpacity="0.6" />
            <stop offset="52%" stopColor="#000000" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        {/* Subtle Outer Drop Glow */}
        <ellipse
          cx="0"
          cy="0"
          rx={rx}
          ry={ry}
          fill="none"
          stroke="#000000"
          strokeWidth="6"
          strokeOpacity="0.03"
          className="blur-[2px]"
        />

        {/* 1px Dashed Signature Orbital Line */}
        <ellipse
          cx="0"
          cy="0"
          rx={rx}
          ry={ry}
          fill="none"
          stroke="#000000"
          strokeWidth="1.2"
          strokeDasharray="4 6"
          strokeOpacity="0.32"
        />

        {/* Animated Light Sweep Glint */}
        <ellipse
          cx="0"
          cy="0"
          rx={rx}
          ry={ry}
          fill="none"
          stroke="url(#orbit-glint)"
          strokeWidth="1.6"
          strokeDasharray={`${rx * 0.4} ${rx * 2}`}
          className="animate-[spin_24s_linear_infinite]"
          style={{ transformOrigin: '0 0' }}
        />
      </svg>
    </div>
  );
};
