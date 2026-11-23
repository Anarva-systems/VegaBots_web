import React from 'react';
import { BotData, COLOR_MAP } from '../../../data/botsData';
import { BotPill } from '../atoms/BotPill';

interface DockBotControlsProps {
  activeBot: BotData;
  isAutoplay: boolean;
  onToggleAutoplay: () => void;
  onOpenFocus: (bot: BotData) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const DockBotControls: React.FC<DockBotControlsProps> = ({
  activeBot,
  isAutoplay,
  onToggleAutoplay,
  onOpenFocus,
  onNext,
  onPrev,
}) => {
  const color = COLOR_MAP[activeBot.colorName] || COLOR_MAP.green;

  return (
    <div className="absolute bottom-5 inset-x-4 sm:inset-x-8 z-30 flex flex-col md:flex-row items-center justify-between gap-3 p-3.5 sm:px-6 rounded-2xl bg-white/70 backdrop-blur-xl border border-black/10 shadow-lg pointer-events-auto">
      {/* Left: Bot Counter, Name, Role */}
      <div className="flex items-center gap-3 w-full md:w-auto">
        {/* Navigation Step Arrows & Counter */}
        <div className="flex items-center gap-1 bg-black/5 rounded-full p-1 border border-black/8">
          <button
            onClick={onPrev}
            className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-black hover:text-white transition-colors text-xs font-mono cursor-pointer"
            aria-label="Previous Bot"
          >
            ←
          </button>
          <span className="font-mono text-xs font-semibold px-2 tabular-nums">
            {activeBot.number} / 12
          </span>
          <button
            onClick={onNext}
            className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-black hover:text-white transition-colors text-xs font-mono cursor-pointer"
            aria-label="Next Bot"
          >
            →
          </button>
        </div>

        {/* Autoplay status button */}
        <button
          onClick={onToggleAutoplay}
          className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-dashed border-black/40 text-black/70 hover:border-black hover:text-black transition-colors cursor-pointer"
          title="Toggle rotation autoplay"
        >
          {isAutoplay ? '▶ Auto' : '⏸ Paused'}
        </button>

        {/* Bot Name and Role Badge */}
        <div className="flex items-center gap-2 truncate">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: color.hex }}
          />
          <span className="font-display uppercase text-lg tracking-wide text-black truncate">
            {activeBot.name}
          </span>
          <span className="hidden sm:inline-block text-xs font-mono text-black/60 truncate">
            — {activeBot.role}
          </span>
        </div>
      </div>

      {/* Middle: Capability Tags */}
      <div className="hidden lg:flex items-center gap-2 overflow-x-auto max-w-md py-0.5">
        {activeBot.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-black/5 text-black/80 border border-black/8 whitespace-nowrap"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 w-full md:w-auto justify-end">
        <BotPill
          active={true}
          onClick={() => onOpenFocus(activeBot)}
          className="shadow-sm w-full md:w-auto"
        >
          <span>Meet {activeBot.name} →</span>
        </BotPill>
      </div>
    </div>
  );
};
