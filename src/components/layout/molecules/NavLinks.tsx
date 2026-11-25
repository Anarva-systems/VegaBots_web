import React from 'react';

interface NavLinksProps {
  onNavClick?: () => void;
  className?: string;
}

const linkClass = 'inline-flex px-2 py-1.5 text-white/75 hover:text-white transition-colors';

export const NavLinks: React.FC<NavLinksProps> = ({ onNavClick, className }) => {
  return (
    <nav
      aria-label="Main Navigation"
      className={`flex items-center gap-2 sm:gap-4 lg:gap-5 text-xs sm:text-sm font-sans font-medium ${className ?? ''}`}
    >
      <a href="#top" onClick={onNavClick} className={`hidden lg:inline-flex ${linkClass}`}>
        Home
      </a>
      <a href="#agents-lookbook" onClick={onNavClick} className={linkClass}>
        Agents
      </a>
      <a href="#why" onClick={onNavClick} className={`hidden md:inline-flex ${linkClass}`}>
        Why
      </a>
      <a href="#connect" onClick={onNavClick} className={`hidden md:inline-flex ${linkClass}`}>
        Connect
      </a>
      <a
        href="#download"
        onClick={onNavClick}
        className="inline-flex items-center justify-center px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-white hover:bg-white/90 text-graphite shadow-md shadow-black/20 transition-all hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
      >
        Download
      </a>
    </nav>
  );
};
