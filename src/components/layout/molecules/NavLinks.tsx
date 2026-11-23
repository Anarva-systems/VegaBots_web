import React from 'react';

interface NavLinksProps {
  onNavClick?: () => void;
}

export const NavLinks: React.FC<NavLinksProps> = ({ onNavClick }) => {
  return (
    <nav
      aria-label="Main Navigation"
      className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm font-sans font-medium"
    >
      <a
        href="#download"
        onClick={onNavClick}
        className="inline-flex items-center justify-center px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-white shadow-md shadow-emerald-950/30 transition-all hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
      >
        Download
      </a>
    </nav>
  );
};
