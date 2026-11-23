import React, { useState, useMemo } from 'react';
import { ALL_BOTS, BotData, COLOR_MAP } from '../../../data/botsData';
import { VegaBot3DFigurine } from '../molecules/VegaBot3DFigurine';

interface BotsGridStageProps {
  activeBot: BotData;
  onSelectBot: (bot: BotData) => void;
  onOpenFocus: (bot: BotData) => void;
}

export const BotsGridStage: React.FC<BotsGridStageProps> = ({
  activeBot,
  onSelectBot,
  onOpenFocus,
}) => {
  const [search, setSearch] = useState('');

  const filteredBots = useMemo(() => {
    return ALL_BOTS.filter((bot) => {
      return (
        bot.name.toLowerCase().includes(search.toLowerCase()) ||
        bot.role.toLowerCase().includes(search.toLowerCase()) ||
        bot.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
      );
    });
  }, [search]);

  return (
    <div className="w-full h-full overflow-y-auto px-6 sm:px-12 pt-16 pb-28">
      {/* Top Controls: Search */}
      <div className="max-w-5xl mx-auto mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="Search lead agents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 pl-9 rounded-full bg-white border border-black/20 text-xs font-mono placeholder:text-black/40 focus:outline-hidden focus:border-black"
          />
          <span className="absolute left-3 top-2.5 text-xs text-black/40">🔍</span>
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-2 text-xs text-black/40 hover:text-black"
            >
              ✕
            </button>
          )}
        </div>

        <div className="text-xs font-mono text-black/60">
          Showing {filteredBots.length} Sovereign Agents
        </div>
      </div>

      {/* Grid of Lead Bots */}
      <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
        {filteredBots.map((bot) => {
          const color = COLOR_MAP[bot.colorName] || COLOR_MAP.green;
          const isActive = bot.id === activeBot.id;

          return (
            <div
              key={bot.id}
              role="button"
              tabIndex={0}
              onClick={() => {
                onSelectBot(bot);
                onOpenFocus(bot);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectBot(bot);
                  onOpenFocus(bot);
                }
              }}
              className={`flex flex-col items-center text-center p-4 rounded-xl transition-all duration-200 cursor-pointer border select-none ${
                isActive
                  ? 'bg-white border-black shadow-md scale-[1.02]'
                  : 'bg-white/60 hover:bg-white border-black/10 hover:border-black/40 shadow-xs'
              }`}
            >
              {/* 3D Colored Mascot */}
              <div className="relative mb-2">
                <VegaBot3DFigurine
                  colorHex={bot.colorHex}
                  size={72}
                  isActive={isActive}
                />
              </div>

              {/* Number */}
              <div className="text-[10px] font-mono text-black/50 mb-0.5">
                #{bot.number}
              </div>

              {/* Bot Name */}
              <h4 className="font-display uppercase text-base tracking-wide text-black truncate max-w-full">
                {bot.name}
              </h4>

              {/* Role Title */}
              <p className="text-[11px] text-black/60 font-sans truncate max-w-full mt-0.5">
                {bot.role}
              </p>

              {/* Color Role Badge */}
              <span
                className="mt-2.5 px-2 py-0.5 rounded-full text-[9px] font-mono uppercase tracking-wider"
                style={{
                  backgroundColor: color.lightBg,
                  color: color.text,
                }}
              >
                {bot.colorName}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
