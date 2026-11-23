import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NavButton } from '../atoms/NavButton';

interface BotInfoCardProps {
  title: string;
  description: string;
  onPrev: () => void;
  onNext: () => void;
  isAnimating: boolean;
}

export const BotInfoCard: React.FC<BotInfoCardProps> = ({
  title,
  description,
  onPrev,
  onNext,
  isAnimating,
}) => {
  return (
    <div
      className="absolute bottom-6 left-4 sm:bottom-20 sm:left-24 select-none"
      style={{
        zIndex: 60,
        maxWidth: '320px',
      }}
    >
      <p
        className="font-bold uppercase tracking-widest mb-2 sm:mb-3 text-base sm:text-[22px] text-white"
        style={{
          opacity: 0.95,
          letterSpacing: '0.02em',
          transition: 'opacity 300ms ease',
        }}
      >
        {title}
      </p>

      <p
        className="hidden sm:block text-xs sm:text-sm text-white mb-4 sm:mb-5 leading-[1.6]"
        style={{
          opacity: 0.85,
          transition: 'opacity 300ms ease',
        }}
      >
        {description}
      </p>

      <div className="flex items-center gap-3">
        <NavButton
          icon={ArrowLeft}
          label="Previous Bot"
          onClick={onPrev}
          disabled={isAnimating}
        />
        <NavButton
          icon={ArrowRight}
          label="Next Bot"
          onClick={onNext}
          disabled={isAnimating}
        />
      </div>
    </div>
  );
};
