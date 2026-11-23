import React, { useState } from 'react';
import { ORBITAL_BOTS, BotData } from '../data/botsData';
import { ViewModeToggle, ViewMode } from '../components/lookbook/molecules/ViewModeToggle';
import { DockBotControls } from '../components/lookbook/molecules/DockBotControls';
import { BotsRingStage } from '../components/lookbook/organisms/BotsRingStage';
import { BotsGridStage } from '../components/lookbook/organisms/BotsGridStage';
import { BotsDrawer } from '../components/lookbook/organisms/BotsDrawer';
import { BotDetailModal } from '../components/lookbook/organisms/BotDetailModal';

export const BotsLookbookSection: React.FC = () => {
  const [activeBot, setActiveBot] = useState<BotData>(ORBITAL_BOTS[0]);
  const [viewMode, setViewMode] = useState<ViewMode>('ring');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [focusBot, setFocusBot] = useState<BotData | null>(null);
  const [isAutoplay, setIsAutoplay] = useState(true);

  const handleNext = () => {
    const currentIndex = ORBITAL_BOTS.findIndex((b) => b.id === activeBot.id);
    const nextIndex = (currentIndex + 1) % ORBITAL_BOTS.length;
    setActiveBot(ORBITAL_BOTS[nextIndex]);
  };

  const handlePrev = () => {
    const currentIndex = ORBITAL_BOTS.findIndex((b) => b.id === activeBot.id);
    const prevIndex = (currentIndex - 1 + ORBITAL_BOTS.length) % ORBITAL_BOTS.length;
    setActiveBot(ORBITAL_BOTS[prevIndex]);
  };

  return (
    <section
      id="agents-lookbook"
      className="relative w-full h-screen min-h-[640px] bg-[#ECECEC] text-black overflow-hidden select-none border-b border-black/10"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* 2. Left Floating Looks Pill */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 z-30 hidden sm:block pointer-events-auto">
        <button
          onClick={() => setIsDrawerOpen(true)}
          className="px-3 py-2 rounded-full border border-dashed border-black/80 bg-white text-black hover:bg-black hover:text-white transition-all text-xs font-mono uppercase tracking-widest shadow-xs cursor-pointer [writing-mode:vertical-lr] rotate-180"
          aria-label="Open agents roster"
        >
          LEAD ROSTER (12)
        </button>
      </div>

      {/* 3. Right Floating View Mode Switch */}
      <ViewModeToggle mode={viewMode} onChange={setViewMode} />

      {/* 4. Active Stage: Ring vs Grid */}
      <div className="relative w-full h-full pb-20">
        {viewMode === 'ring' ? (
          <BotsRingStage
            activeBot={activeBot}
            onActiveBotChange={setActiveBot}
            onOpenFocus={setFocusBot}
            isAutoplay={isAutoplay}
          />
        ) : (
          <BotsGridStage
            activeBot={activeBot}
            onSelectBot={setActiveBot}
            onOpenFocus={setFocusBot}
          />
        )}
      </div>

      {/* 5. Bottom Dock Controls */}
      <DockBotControls
        activeBot={activeBot}
        isAutoplay={isAutoplay}
        onToggleAutoplay={() => setIsAutoplay((prev) => !prev)}
        onOpenFocus={setFocusBot}
        onNext={handleNext}
        onPrev={handlePrev}
      />

      {/* 6. Side Roster Drawer */}
      <BotsDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        activeBot={activeBot}
        onSelectBot={(bot) => {
          setActiveBot(bot);
          setFocusBot(bot);
        }}
      />

      {/* 7. Focus / Detail Modal */}
      <BotDetailModal
        bot={focusBot}
        onClose={() => setFocusBot(null)}
      />
    </section>
  );
};

export default BotsLookbookSection;
