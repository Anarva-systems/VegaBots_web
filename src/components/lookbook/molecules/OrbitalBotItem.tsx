import React from 'react';
import { BotData, COLOR_MAP } from '../../../data/botsData';
import { VegaBot3DFigurine } from './VegaBot3DFigurine';

interface OrbitalBotItemProps {
  bot: BotData;
  x: number;
  y: number;
  depth: number;
  scale: number;
  zIndex: number;
  isActive: boolean;
  isHovered: boolean;
  onHover: (id: string | null) => void;
  onSelect: (bot: BotData) => void;
}

export const OrbitalBotItem: React.FC<OrbitalBotItemProps> = ({
  bot,
  x,
  y,
  depth,
  scale,
  zIndex,
  isActive,
  isHovered,
  onHover,
  onSelect,
}) => {
  const color = COLOR_MAP[bot.colorName] || COLOR_MAP.green;

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${bot.name} - ${bot.role}`}
      aria-current={isActive}
      onClick={() => onSelect(bot)}
      onMouseEnter={() => onHover(bot.id)}
      onMouseLeave={() => onHover(null)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(bot);
        }
      }}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer select-none focus:outline-hidden group"
      style={{
        transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
        zIndex,
        transition: 'transform 80ms linear, opacity 180ms ease-out',
        opacity: Math.max(0.45, depth),
      }}
    >
      {/* 3D Color-Tinted Vega Mascot Figurine */}
      <VegaBot3DFigurine
        colorHex={bot.colorHex}
        size={88}
        isHovered={isHovered}
        isActive={isActive}
      />

      {/* Floating Name Capsule when Active or Hovered */}
      <div
        className={`absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-0.5 rounded-full text-[11px] font-mono tracking-tight pointer-events-none transition-all duration-200 ${
          isActive
            ? 'bg-black text-white shadow-md opacity-100 scale-100'
            : isHovered
            ? 'bg-white text-black border border-solid border-black/80 shadow-xs opacity-100 scale-95'
            : 'opacity-0 scale-75'
        }`}
      >
        <span className="font-semibold">{bot.name}</span>
      </div>

      {/* Ground Projection Ring Shadow */}
      <div
        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-3 rounded-full filter blur-[2px] pointer-events-none transition-opacity duration-200"
        style={{
          backgroundColor: isActive ? 'rgba(0,0,0,0.4)' : color.glow,
          opacity: 0.5 + depth * 0.45,
          transform: `scale(${0.85 + depth * 0.4})`,
        }}
      />
    </div>
  );
};
