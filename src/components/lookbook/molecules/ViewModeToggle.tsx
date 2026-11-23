import React from 'react';

export type ViewMode = 'ring' | 'grid';

interface ViewModeToggleProps {
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export const ViewModeToggle: React.FC<ViewModeToggleProps> = ({ mode, onChange }) => {
  return (
    <div className="absolute right-4 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-1.5 p-1 rounded-full bg-white/80 backdrop-blur-md border border-black/15 shadow-sm pointer-events-auto">
      <button
        onClick={() => onChange('ring')}
        aria-label="Ring view"
        title="Ring orbit view"
        className={`w-9 h-9 flex items-center justify-center rounded-full transition-all cursor-pointer ${
          mode === 'ring'
            ? 'bg-black text-white shadow-xs'
            : 'text-black/60 hover:text-black hover:bg-black/5'
        }`}
      >
        {/* Orbital circle icon */}
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
          <ellipse cx="12" cy="12" rx="9" ry="5" />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </svg>
      </button>

      <button
        onClick={() => onChange('grid')}
        aria-label="Grid view"
        title="All 49 bots grid gallery"
        className={`w-9 h-9 flex items-center justify-center rounded-full transition-all cursor-pointer ${
          mode === 'grid'
            ? 'bg-black text-white shadow-xs'
            : 'text-black/60 hover:text-black hover:bg-black/5'
        }`}
      >
        {/* Grid layout icon */}
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      </button>
    </div>
  );
};
