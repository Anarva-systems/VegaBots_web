import React from 'react';

interface GhostTextProps {
  text: string;
}

export const GhostText: React.FC<GhostTextProps> = ({ text }) => {
  return (
    <div
      className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none"
      style={{
        zIndex: 2,
        top: '22%',
        fontFamily: "'Anton', sans-serif",
        fontSize: 'clamp(50px, 16vw, 210px)',
        fontWeight: 900,
        color: '#FFFFFF',
        opacity: 0.14,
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
