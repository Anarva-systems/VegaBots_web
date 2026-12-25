import { useState } from 'react';

const links = [
  { href: '#team', label: 'Bots' },
  { href: '#approvals', label: 'Approvals' },
  { href: '#features', label: 'Features' },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
      className="fixed inset-x-0 top-0 z-40 border-b border-line bg-paper pt-[env(safe-area-inset-top)]"
    >
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between gap-3">
        <a href="#top" className="mr-auto flex items-center gap-2 md:mr-0">
          <img src="/vega_logo.png" alt="" width={36} height={36} className="h-9 w-9" />
          <span className="display text-lg" translate="no">
            VegaBots
          </span>
        </a>
        <ul className="hidden items-center gap-8 text-[0.95rem] font-medium md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-mute transition-colors hover:text-ink">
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
          className="button-line min-h-10 px-3 md:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <a href="#download" onClick={() => setOpen(false)} className="button-solid min-h-10 px-4">
          Download
        </a>
      </nav>
      {open && (
        <ul id="menu" className="wrap border-t border-line py-2 font-semibold md:hidden">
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
