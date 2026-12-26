import React from 'react';

// SVG fractalNoise data URI with baseFrequency=0.9, numOctaves=4, opacity 0.08 inside SVG
const NOISE_SVG = `data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='noise'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23noise)' opacity='0.08'/></svg>`;

export const GrainOverlay: React.FC = () => {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        zIndex: 50,
        backgroundImage: `url("${NOISE_SVG}")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '200px 200px',
        opacity: 0.4,
      }}
      aria-hidden="true"
    />
  );
};
