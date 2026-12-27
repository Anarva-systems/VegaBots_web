import { useEffect, useState } from 'react';

const links = [
  { href: '#features', label: 'Features' },
  { href: '#why', label: 'How it works' },
  { href: '#agents-lookbook', label: 'Agents' },
  { href: '#connect', label: 'Connect' },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
      className={`fixed inset-x-0 top-0 z-[70] border-b pt-[env(safe-area-inset-top)] transition-colors ${
        scrolled || open ? 'border-line bg-paper' : 'border-transparent'
      }`}
    >
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between gap-3">
        <a href="#top" className="mr-auto flex items-center gap-2 lg:mr-0">
          <img src="/vega_logo.png" alt="" width={36} height={36} className="h-9 w-9" />
          <span className="font-display text-base uppercase tracking-[0.2em]" translate="no">
            VegaBots
          </span>
        </a>
        <ul className="hidden items-center gap-8 text-sm font-medium lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-graphite-muted transition-colors hover:text-graphite">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((value) => !value)}
          className="button-line min-h-10 px-4 lg:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <a href="#download" onClick={() => setOpen(false)} className="button-solid min-h-10 px-4">
          Download
        </a>
      </nav>
      {open && (
        <ul id="menu" className="wrap border-t border-line py-2 font-semibold lg:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)} className="block py-3">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
