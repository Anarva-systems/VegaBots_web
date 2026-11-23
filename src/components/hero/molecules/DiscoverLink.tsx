import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface DiscoverLinkProps {
  href?: string;
  label?: string;
}

export const DiscoverLink: React.FC<DiscoverLinkProps> = ({
  href = '#download',
  label = 'DISCOVER IT',
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={href}
      className="absolute bottom-6 right-4 sm:bottom-20 sm:right-10 flex items-center gap-2 select-none group focus:outline-none focus:ring-2 focus:ring-white/50"
      style={{
        zIndex: 60,
        fontFamily: "'Anton', sans-serif",
        fontSize: 'clamp(20px, 4vw, 56px)',
        fontWeight: 400,
        color: '#FFFFFF',
        opacity: isHovered ? 1 : 0.95,
        letterSpacing: '-0.02em',
        lineHeight: 1,
        textTransform: 'uppercase',
        textDecoration: 'none',
        transition: 'opacity 200ms ease',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span>{label}</span>
      <ArrowRight
        className="w-5 h-5 sm:w-8 sm:h-8 transition-transform duration-200 group-hover:translate-x-1"
        strokeWidth={2.25}
        aria-hidden="true"
      />
    </a>
  );
};
