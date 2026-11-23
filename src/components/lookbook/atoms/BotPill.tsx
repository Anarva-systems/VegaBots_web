import React from 'react';

interface BotPillProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  children: React.ReactNode;
  variant?: 'dashed' | 'solid';
}

export const BotPill: React.FC<BotPillProps> = ({
  active = false,
  children,
  variant = 'dashed',
  className = '',
  ...props
}) => {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center min-h-[36px] px-4 rounded-full text-[12px] font-medium uppercase tracking-[0.02em] select-none transition-all duration-200 cursor-pointer ${
        active
          ? 'bg-black text-white border border-solid border-black shadow-sm'
          : variant === 'dashed'
          ? 'bg-white text-black border border-dashed border-black/80 hover:bg-black hover:text-white hover:border-solid hover:border-black'
          : 'bg-white text-black border border-solid border-black/20 hover:border-black'
      } ${className}`}
    >
      {children}
    </button>
  );
};
