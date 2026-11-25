import React, { useState } from 'react';
import { ORBITAL_BOTS, BotData } from '../data/botsData';
import { BotsRingStage } from '../components/lookbook/organisms/BotsRingStage';
import { BotDetailModal } from '../components/lookbook/organisms/BotDetailModal';
import { FigurineSprites } from '../components/lookbook/LookbookFigurines';

export const BotsLookbookSection: React.FC = () => {
  const [activeBot, setActiveBot] = useState<BotData>(ORBITAL_BOTS[0]);
  const [focusBot, setFocusBot] = useState<BotData | null>(null);

  return (
    <section
      id="agents-lookbook"
      className="relative isolate w-full h-[100svh] min-h-[600px] bg-white text-black overflow-hidden select-none"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* One shared WebGL canvas bakes every figurine used in this section. */}
      <FigurineSprites>
        <BotsRingStage
          activeBot={activeBot}
          onActiveBotChange={setActiveBot}
          onOpenFocus={setFocusBot}
        />

        <BotDetailModal bot={focusBot} onClose={() => setFocusBot(null)} />
      </FigurineSprites>
    </section>
  );
};

export default BotsLookbookSection;
