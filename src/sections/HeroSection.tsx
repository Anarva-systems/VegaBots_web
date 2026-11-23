import React, { useState, useEffect } from 'react';
import { GrainOverlay } from '../components/hero/atoms/GrainOverlay';
import { GhostText } from '../components/hero/atoms/GhostText';
import { DiscoverLink } from '../components/hero/molecules/DiscoverLink';
import { VegaHero3D } from '../components/hero/molecules/VegaHero3D';
import { HeroContentCard } from '../components/hero/molecules/HeroContentCard';

export const HeroSection: React.FC = () => {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false,
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: '#0B6E48', // Vega Signature Emerald Green
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div
        className="relative w-full overflow-hidden"
        style={{ height: '100vh' }}
      >
        {/* 1. Grain overlay */}
        <GrainOverlay />

        {/* 2. Giant ghost typography */}
        <GhostText text="VEGABOTS" />

        {/* 4. Single Interactive 3D Mascot */}
        <VegaHero3D modelUrl="/vega.glb" isMobile={isMobile} />

        {/* 5. Bottom-left hero narrative & primary CTAs */}
        <HeroContentCard />
      </div>
    </section>
  );
};

export default HeroSection;
