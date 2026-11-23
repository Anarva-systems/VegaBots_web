import React from 'react';

interface BrandLabelProps {
  label?: string;
  tagline?: string;
}

export const BrandLabel: React.FC<BrandLabelProps> = ({
  label = 'VEGABOTS',
  tagline = 'PERSONAL AI WORKSPACE',
}) => {
  return (
    <div
      className="absolute top-6 left-4 sm:left-8 flex items-center gap-2 select-none"
      style={{ zIndex: 60 }}
    >
      <span
        className="text-xs font-semibold uppercase text-white"
        style={{
          opacity: 0.9,
          letterSpacing: '0.18em',
        }}
      >
        {label}
      </span>
      <span
        className="hidden sm:inline-block text-[10px] font-medium tracking-widest text-white/60 uppercase border-l border-white/30 pl-2"
      >
        {tagline}
      </span>
    </div>
  );
};
