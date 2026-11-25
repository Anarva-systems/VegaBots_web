import React, { useEffect, useState } from 'react';
import { cn } from '../../lib/cn';

interface LiquidButtonProps {
  children: React.ReactNode;
  href?: string;
  download?: boolean | string;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  'aria-label'?: string;
}

export const LiquidButton: React.FC<LiquidButtonProps> = ({
  children,
  href,
  download,
  className,
  onClick,
  'aria-label': ariaLabel,
}) => {
  const [pressed, setPressed] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const handlers = {
    onMouseDown: () => setPressed(true),
    onMouseUp: () => setPressed(false),
    onMouseLeave: () => setPressed(false),
    onTouchStart: () => setPressed(true),
    onTouchEnd: () => setPressed(false),
    onTouchCancel: () => setPressed(false),
  };

  const content = (
    <>
      {/* Glass rim */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-gradient-to-b from-white via-black/10 to-white/80 shadow-[0_6px_20px_rgba(0,0,0,0.10)]"
      />
      {/* Frosted body */}
      <span
        aria-hidden="true"
        className="absolute inset-[1px] rounded-full bg-white/55 backdrop-blur-xl"
      />
      {/* Inner bevel and shine */}
      <span
        aria-hidden="true"
        className="absolute inset-[1px] rounded-full shadow-[inset_2px_2px_3px_rgba(255,255,255,0.9),inset_-2px_-2px_4px_rgba(0,0,0,0.14),inset_0_0_8px_rgba(255,255,255,0.5)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-[6px] h-[35%] rounded-full bg-gradient-to-b from-white/70 to-transparent opacity-70"
      />
      <span
        className="relative z-10 inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold text-graphite"
        style={{ transform: pressed ? 'scale(0.985)' : 'scale(1)', transition: 'transform 150ms ease' }}
      >
        {children}
      </span>
    </>
  );

  const classes = cn(
    'group relative inline-flex cursor-pointer rounded-full p-[1px] transition-transform duration-200 ease-out hover:scale-[1.02] active:scale-[0.98]',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-graphite focus-visible:ring-offset-2',
    className,
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        onClick={onClick}
        aria-label={ariaLabel}
        className={classes}
        {...handlers}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={classes}
      {...handlers}
      data-touch={isTouch ? 'true' : undefined}
    >
      {content}
    </button>
  );
};
