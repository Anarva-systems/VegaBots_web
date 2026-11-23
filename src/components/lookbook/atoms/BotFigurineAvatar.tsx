import React from 'react';
import { COLOR_MAP, BotData } from '../../../data/botsData';

interface BotFigurineAvatarProps {
  bot: BotData;
  size?: number;
  isHovered?: boolean;
  isActive?: boolean;
}

export const BotFigurineAvatar: React.FC<BotFigurineAvatarProps> = ({
  bot,
  size = 64,
  isHovered = false,
  isActive = false,
}) => {
  const color = COLOR_MAP[bot.colorName] || COLOR_MAP.green;

  return (
    <div
      className="relative flex items-center justify-center transition-transform duration-300 pointer-events-none"
      style={{
        width: size,
        height: size,
      }}
    >
      {/* Dynamic Aura Glow */}
      <div
        className="absolute rounded-full filter blur-md transition-opacity duration-300"
        style={{
          width: size * 0.85,
          height: size * 0.85,
          backgroundColor: color.hex,
          opacity: isActive ? 0.6 : isHovered ? 0.45 : 0.22,
          transform: isActive ? 'scale(1.2)' : 'scale(1)',
        }}
      />

      {/* SVG Figurine Silhouette with Mascot Horn and Expressive Face */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full relative z-10 drop-shadow-md"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`grad-${bot.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E232A" />
            <stop offset="60%" stopColor="#11141A" />
            <stop offset="100%" stopColor="#0B0E13" />
          </linearGradient>
          <radialGradient id={`highlight-${bot.id}`} cx="35%" cy="30%" r="60%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.35)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
        </defs>

        {/* Mascot Organic Body with Signature Horn */}
        <path
          d="M 50 12 C 55 18, 59 28, 64 34 C 74 38, 86 48, 86 62 C 86 78, 72 88, 50 88 C 28 88, 14 78, 14 62 C 14 48, 26 38, 36 34 C 41 28, 45 18, 50 12 Z"
          fill={`url(#grad-${bot.id})`}
          stroke={isActive ? '#000000' : color.hex}
          strokeWidth={isActive ? '3' : '2'}
        />

        {/* Specular Highlight */}
        <path
          d="M 50 14 C 54 20, 58 29, 62 35 C 71 39, 82 48, 82 60 C 82 72, 70 82, 50 82 C 34 82, 22 74, 20 62 C 26 44, 40 28, 50 14 Z"
          fill={`url(#highlight-${bot.id})`}
        />

        {/* Big Expressive Anime/Mascot Eyes */}
        <ellipse cx="40" cy="56" rx="5.5" ry="9" fill="#FFFFFF" />
        <ellipse cx="60" cy="56" rx="5.5" ry="9" fill="#FFFFFF" />
        <ellipse cx="41.5" cy="54" rx="2.5" ry="4" fill="#0F1216" />
        <ellipse cx="61.5" cy="54" rx="2.5" ry="4" fill="#0F1216" />
        <circle cx="43" cy="52" r="1.2" fill="#FFFFFF" />
        <circle cx="63" cy="52" r="1.2" fill="#FFFFFF" />

        {/* Cute Smile */}
        <path
          d="M 46 68 Q 50 72 54 68"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />

        {/* Role Accent Gem / Core */}
        <circle
          cx="50"
          cy="77"
          r="4"
          fill={color.hex}
          stroke="#FFFFFF"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
};
