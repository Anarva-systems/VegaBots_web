import React from 'react';
import { LucideIcon } from 'lucide-react';

interface NavButtonProps {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export const NavButton: React.FC<NavButtonProps> = ({
  icon: Icon,
  label,
  onClick,
  disabled = false,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center text-white focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed group"
      style={{
        backgroundColor: 'transparent',
        border: '2px solid #FFFFFF',
        transition: 'transform 150ms ease, background-color 150ms ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.08)';
        e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.backgroundColor = 'transparent';
      }}
    >
      <Icon
        size={26}
        strokeWidth={2.25}
        className="text-white transition-transform duration-150 group-active:scale-95"
      />
    </button>
  );
};
