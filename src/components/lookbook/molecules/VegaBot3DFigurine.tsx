import React from 'react';
import { useFigurineSprite } from '../LookbookFigurines';

interface VegaBot3DFigurineProps {
  colorHex: string;
  size?: number;
  isHovered?: boolean;
  isActive?: boolean;
}

export const VegaBot3DFigurine: React.FC<VegaBot3DFigurineProps> = ({
  colorHex,
  size = 72,
  isHovered = false,
  isActive = false,
}) => {
  const sprite = useFigurineSprite(colorHex);
  // Stable per-colour offset so the bots do not bob in lockstep.
  const delay = -((parseInt(colorHex.replace('#', ''), 16) || 0) % 360) / 120;
  // Stagger the entrance by colour so the ring assembles instead of popping at once.
  const enterDelay = ((parseInt(colorHex.replace('#', ''), 16) || 0) % 12) * 45;

  return (
    <div
      className="relative flex items-center justify-center pointer-events-none select-none transition-transform duration-200"
      style={{
        width: size,
        height: size,
        transform: isActive ? 'scale(1.1)' : isHovered ? 'scale(1.05)' : 'scale(1)',
      }}
    >
      {sprite ? (
        <img
          src={sprite}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="lookbook-bot relative z-10 h-full w-full object-contain"
          style={{ animationDelay: `${delay}s, ${enterDelay}ms` }}
        />
      ) : (
        <div
          className="relative z-10 w-1/3 h-1/3 rounded-full"
          style={{ backgroundColor: `${colorHex}88` }}
        />
      )}
    </div>
  );
};
