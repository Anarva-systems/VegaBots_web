import React from 'react';
import { useFigurineSprite } from '../LookbookFigurines';

interface VegaCenterPieceProps {
  onSelectCaptain: () => void;
}

export const VegaCenterPiece: React.FC<VegaCenterPieceProps> = ({ onSelectCaptain }) => {
  const sprite = useFigurineSprite('original');

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center text-center pointer-events-auto">
      {/* Captain Vega Mascot */}
      <div
        role="button"
        tabIndex={0}
        onClick={onSelectCaptain}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectCaptain();
          }
        }}
        className="w-28 h-28 sm:w-44 sm:h-44 relative cursor-pointer group focus:outline-none"
        title="Vega — Supreme Orchestrator"
      >
        {sprite ? (
          <img
            src={sprite}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="lookbook-bot relative h-full w-full object-contain"
            style={{ animationDelay: '0s, 120ms' }}
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center text-xs text-black/40">
            Loading Vega...
          </div>
        )}

        {/* Floating Pill Tag */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 sm:px-3 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider shadow-sm flex items-center gap-1 group-hover:bg-black transition-colors">
          <span>Vega</span>
        </div>
      </div>
    </div>
  );
};
