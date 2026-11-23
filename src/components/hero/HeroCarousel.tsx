import React, { useState, useEffect, useCallback, useRef } from 'react';
import { BotItem, Role } from './types';
import { GrainOverlay } from './atoms/GrainOverlay';
import { GhostText } from './atoms/GhostText';
import { BrandLabel } from './atoms/BrandLabel';
import { CarouselFigurine } from './atoms/CarouselFigurine';
import { BotInfoCard } from './molecules/BotInfoCard';
import { DiscoverLink } from './molecules/DiscoverLink';

export const BOT_IMAGES: BotItem[] = [
  {
    id: 'bot-orchestrator',
    name: 'ORCHESTRATOR BOT',
    roleTitle: 'VEGABOTS SQUAD',
    description:
      'A personal AI-agent team for desktop and mobile. Collaborate with specialized bots that plan, execute, and divide tasks seamlessly across your workspace.',
    ghostText: 'VEGABOTS',
    src: '/vega.glb', // Interactive 3D Vega model
    bg: '#0B6E48', // Vega Signature Emerald Green
    panel: '#128C5D',
  },
];

export const HeroCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false,
  );
  const animTimeoutRef = useRef<number | null>(null);

  // 1. Preload 2D image assets on mount
  useEffect(() => {
    BOT_IMAGES.forEach((item) => {
      if (!item.src.toLowerCase().endsWith('.glb')) {
        const img = new Image();
        img.src = item.src;
      }
    });
  }, []);

  // 2. Responsive detection for isMobile
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 3. Navigation handler with 650ms lock
  const navigate = useCallback(
    (direction: 'next' | 'prev') => {
      if (isAnimating) return;

      setIsAnimating(true);
      setActiveIndex((prev) =>
        direction === 'next' ? (prev + 1) % 4 : (prev + 3) % 4,
      );

      if (animTimeoutRef.current) {
        window.clearTimeout(animTimeoutRef.current);
      }
      animTimeoutRef.current = window.setTimeout(() => {
        setIsAnimating(false);
      }, 650);
    },
    [isAnimating],
  );

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        navigate('next');
      } else if (e.key === 'ArrowLeft') {
        navigate('prev');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  useEffect(() => {
    return () => {
      if (animTimeoutRef.current) {
        window.clearTimeout(animTimeoutRef.current);
      }
    };
  }, []);

  // 4. Role derivation:
  // center = activeIndex
  // left = (activeIndex + 3) % 4
  // right = (activeIndex + 1) % 4
  // back = (activeIndex + 2) % 4
  const getRole = (index: number): Role => {
    if (index === activeIndex) return 'center';
    if (index === (activeIndex + 3) % 4) return 'left';
    if (index === (activeIndex + 1) % 4) return 'right';
    return 'back';
  };

  const activeBot = BOT_IMAGES[activeIndex];

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: activeBot.bg,
        transition: 'background-color 650ms cubic-bezier(0.4,0,0.2,1)',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div
        className="relative w-full overflow-hidden"
        style={{ height: '100vh' }}
      >
        {/* 1. Grain overlay */}
        <GrainOverlay />

        {/* 2. Giant ghost text */}
        <GhostText text={activeBot.ghostText} />

        {/* 3. Top-left brand label */}
        <BrandLabel
          label="VEGABOTS"
          tagline="PERSONAL AI WORKSPACE"
        />

        {/* 4. Carousel figurines stage */}
        <div
          className="absolute inset-0 pointer-events-auto"
          style={{ zIndex: 3 }}
        >
          {BOT_IMAGES.map((item, index) => {
            const role = getRole(index);
            return (
              <CarouselFigurine
                key={item.id}
                src={item.src}
                alt={item.name}
                role={role}
                isMobile={isMobile}
                onClickCenter={() => {
                  if (role === 'left') navigate('prev');
                  if (role === 'right') navigate('next');
                  if (role === 'back') navigate('next');
                }}
              />
            );
          })}
        </div>

        {/* 5. Bottom-left text + nav buttons */}
        <BotInfoCard
          title={activeBot.roleTitle}
          description={activeBot.description}
          onPrev={() => navigate('prev')}
          onNext={() => navigate('next')}
          isAnimating={isAnimating}
        />

        {/* 6. Bottom-right link */}
        <DiscoverLink
          href="#download"
          label="EXPLORE BOTS"
        />
      </div>
    </div>
  );
};
