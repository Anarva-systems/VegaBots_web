import React, { useState, useEffect } from 'react';
import { VegaLogo3D } from './atoms/VegaLogo3D';
import { NavLinks } from './molecules/NavLinks';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className="fixed top-4 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-[88%] sm:w-[84%] md:w-[80%] max-w-5xl transition-all duration-300 ease-out"
    >
      <div
        className={`w-full px-4 sm:px-6 py-2 sm:py-2.5 rounded-full flex items-center justify-between border transition-all duration-300 ${scrolled
          ? 'bg-black/60 backdrop-blur-2xl border-white/25 shadow-2xl shadow-black/40'
          : 'bg-black/35 backdrop-blur-xl border-white/15 shadow-xl shadow-black/25'
          }`}
      >
        <a
          href="#top"
          className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-full"
          aria-label="VegaBots - Back to top"
        >
          <VegaLogo3D />
        </a>

        <NavLinks />
      </div>
    </header>
  );
};
