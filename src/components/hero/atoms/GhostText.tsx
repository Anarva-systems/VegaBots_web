import React from 'react';

interface GhostTextProps {
  text: string;
}

export const GhostText: React.FC<GhostTextProps> = ({ text }) => {
  return (
    <div
      className="hero-ghost-text absolute inset-x-0 top-[11%] sm:top-[22%] flex items-center justify-center pointer-events-none select-none"
      style={{
        zIndex: 2,
        fontFamily: "'Anton', sans-serif",

        fontWeight: 900,
        color: '#1E1E24',
        opacity: 0.06,
        lineHeight: 1,
        textTransform: 'uppercase',
        letterSpacing: '-0.02em',
        whiteSpace: 'nowrap',
        transition: 'all 650ms cubic-bezier(0.4, 0, 0.2, 1)',
      }}
      aria-hidden="true"
    >
      {text}
    </div>
  );
};
