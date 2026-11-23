import React, { useState, useMemo } from 'react';
import { ALL_BOTS, BotData, COLOR_MAP } from '../../../data/botsData';
import { VegaBot3DFigurine } from '../molecules/VegaBot3DFigurine';

interface BotsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeBot: BotData;
  onSelectBot: (bot: BotData) => void;
}

export const BotsDrawer: React.FC<BotsDrawerProps> = ({
  isOpen,
  onClose,
  activeBot,
  onSelectBot,
}) => {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return ALL_BOTS.filter(
      (b) =>
        b.name.toLowerCase().includes(search.toLowerCase()) ||
        b.role.toLowerCase().includes(search.toLowerCase()) ||
        b.tags.some((t) => t.toLowerCase().includes(search.toLowerCase())),
    );
  }, [search]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex pointer-events-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <aside className="relative w-full max-w-md h-full bg-[#FAFAFA] border-r border-black/15 shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-300">
        {/* Header */}
        <div className="p-5 border-b border-black/10 flex items-center justify-between bg-white">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <h3 className="font-display uppercase text-lg tracking-wide text-black">
                Lead Collective
              </h3>
            </div>
            <p className="text-xs font-mono text-black/50 mt-0.5">
              12 Sovereign AI Agents Available Offline
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center border border-black/15 hover:bg-black hover:text-white transition-colors cursor-pointer text-xs"
            aria-label="Close drawer"
          >
            ✕
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-black/10 bg-white/70">
          <input
            type="text"
            placeholder="Search agents by role, name, or skill..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3.5 py-2 rounded-lg bg-white border border-black/20 text-xs font-mono focus:outline-hidden focus:border-black"
            autoFocus
          />
        </div>

        {/* Roster List */}
        <div className="flex-1 overflow-y-auto divide-y divide-black/5">
          {filtered.map((bot) => {
            const color = COLOR_MAP[bot.colorName] || COLOR_MAP.green;
            const isActive = bot.id === activeBot.id;

            return (
              <button
                key={bot.id}
                onClick={() => {
                  onSelectBot(bot);
                  onClose();
                }}
                className={`w-full text-left px-5 py-3.5 flex items-center justify-between transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-black text-white'
                    : 'hover:bg-black/5 text-black'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 flex items-center justify-center shrink-0">
                    <VegaBot3DFigurine
                      colorHex={bot.colorHex}
                      size={44}
                      isActive={isActive}
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[11px] opacity-60">#{bot.number}</span>
                      <span className="font-semibold text-sm">{bot.name}</span>
                    </div>
                    <p className={`text-xs ${isActive ? 'text-white/80' : 'text-black/60'} truncate max-w-[220px]`}>
                      {bot.role}
                    </p>
                  </div>
                </div>

                <span
                  className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider shrink-0"
                  style={{
                    backgroundColor: isActive ? 'rgba(255,255,255,0.2)' : color.lightBg,
                    color: isActive ? '#FFFFFF' : color.text,
                  }}
                >
                  {bot.colorName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-black/10 bg-white text-center">
          <p className="text-[11px] font-mono text-black/50">
            Esc to close · Click an agent to focus
          </p>
        </div>
      </aside>
    </div>
  );
};
