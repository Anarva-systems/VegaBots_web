import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavLinks } from './molecules/NavLinks';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-4 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-[84%] sm:w-[72%] md:w-[64%] max-w-3xl transition-all duration-300 ease-out">
      <div
        className={`w-full px-4 sm:px-6 py-2 sm:py-2.5 rounded-full flex items-center justify-between border transition-all duration-300 ${
          scrolled
            ? 'bg-black/55 backdrop-blur-2xl border-white/20 shadow-2xl shadow-black/30'
            : 'bg-black/45 backdrop-blur-xl border-white/15 shadow-xl shadow-black/25'
        }`}
      >
        <a
          href="#top"
          onClick={closeMenu}
          className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-full"
          aria-label="VegaBots — Back to top"
        >
          <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-white">
            <img
              src="/vega_logo.png"
              alt=""
              aria-hidden="true"
              width={80}
              height={80}
              className="h-full w-full object-contain mix-blend-multiply"
            />
          </span>
          <span className="hidden sm:inline font-display uppercase text-sm tracking-[0.16em] text-white">
            VegaBots
          </span>
        </a>

        <div className="flex items-center gap-2">
          <NavLinks className="hidden sm:flex" onNavClick={closeMenu} />
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
            className="sm:hidden flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="sm:hidden absolute top-full left-0 right-0 mt-2 rounded-2xl border border-white/20 bg-black/60 p-2 shadow-2xl backdrop-blur-2xl"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col text-sm font-sans text-white/85">
            <a href="#top" onClick={closeMenu} className="rounded-xl px-4 py-2.5 hover:bg-white/10">
              Home
            </a>
            <a
              href="#agents-lookbook"
              onClick={closeMenu}
              className="rounded-xl px-4 py-2.5 hover:bg-white/10"
            >
              Agents
            </a>
            <a href="#why" onClick={closeMenu} className="rounded-xl px-4 py-2.5 hover:bg-white/10">
              Why VegaBots
            </a>
            <a
              href="#connect"
              onClick={closeMenu}
              className="rounded-xl px-4 py-2.5 hover:bg-white/10"
            >
              Vega Connect
            </a>
            <a
              href="#download"
              onClick={closeMenu}
              className="mt-1 rounded-full bg-white px-4 py-2.5 text-center font-semibold text-graphite"
            >
              Download
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
