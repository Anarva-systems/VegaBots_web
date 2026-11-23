import React, { useState, useEffect } from 'react';
import { VegaLogo3D } from '../../layout/atoms/VegaLogo3D';

interface LookbookStatusBarProps {
  totalBots: number;
  activeCount?: number;
  onOpenDrawer: () => void;
}

export const LookbookStatusBar: React.FC<LookbookStatusBarProps> = ({
  totalBots,
  onOpenDrawer,
}) => {
  const [time, setTime] = useState<string>('06:00');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        new Intl.DateTimeFormat(undefined, {
          hour: '2-digit',
          minute: '2-digit',
        }).format(now),
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="absolute top-0 inset-x-0 z-30 h-12 flex items-center justify-between px-6 sm:px-8 border-b border-black/8 bg-white/40 backdrop-blur-md pointer-events-auto">
      {/* Left: Clock & Signal */}
      <div className="flex items-center gap-4 text-xs font-mono tracking-wider text-black/70">
        <span className="font-semibold text-black">{time}</span>
        <div className="hidden sm:flex items-center gap-1.5" title="Local Offline Node">
          <div className="flex items-end gap-[2px] h-3">
            <span className="w-[3px] h-1 bg-black/60 rounded-xs" />
            <span className="w-[3px] h-1.5 bg-black/60 rounded-xs" />
            <span className="w-[3px] h-2 bg-black/60 rounded-xs" />
            <span className="w-[3px] h-3 bg-black/25 rounded-xs" />
          </div>
          <span className="text-[11px] uppercase tracking-wider text-black/60 font-sans">Local Mode</span>
        </div>
      </div>

      {/* Center: Brand Pill */}
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 flex items-center justify-center">
          <VegaLogo3D />
        </div>
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-black">
          Vega Collective
        </span>
      </div>

      {/* Right: Battery & Team Tally Button */}
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-black/60">
          <div className="w-5 h-2.5 border border-black/60 rounded-xs p-[1px] relative flex items-center">
            <div className="h-full bg-emerald-600 rounded-[0.5px]" style={{ width: '85%' }} />
            <div className="absolute -right-[3px] top-[2px] w-[2px] h-[4px] bg-black/60 rounded-r-xs" />
          </div>
          <span>85%</span>
        </div>

        <button
          onClick={onOpenDrawer}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-dashed border-black/80 bg-white text-black hover:bg-black hover:text-white transition-all text-xs font-medium cursor-pointer shadow-xs"
          aria-label="View all bots"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>ROSTER ({totalBots})</span>
        </button>
      </div>
    </header>
  );
};
