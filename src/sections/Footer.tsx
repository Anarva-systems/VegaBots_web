import type { FC } from 'react';
import { site } from '../downloads';
import { FooterMascot } from '../components/layout/FooterMascot';
import { Words } from '../components/Words';
import { useInView } from '../lib/useInView';

const socialLinkClass =
  'flex h-9 w-9 items-center justify-center rounded-full border border-graphite/20 text-graphite transition-colors hover:bg-graphite hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-graphite/40';

const MailIcon: FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

const InstagramIcon: FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedinIcon: FC = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.7c0-1.36-.03-3.1-1.95-3.1-1.95 0-2.25 1.47-2.25 2.99V21H9V9Z" />
  </svg>
);

const socials = [
  { label: 'Email VegaBots', href: `mailto:${site.email}`, Icon: MailIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/', Icon: InstagramIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', Icon: LinkedinIcon },
];

export function Footer() {
  const { ref, seen } = useInView<HTMLElement>(0.15);

  return (
  <footer
    ref={ref}
    className="relative w-full overflow-hidden bg-stage px-6 pt-14 text-graphite sm:px-10 sm:pt-20 lg:px-16"
  >
    <div className="relative z-10 mx-auto max-w-7xl">
      <div className="grid gap-10 md:grid-cols-[1fr_auto_1fr] md:items-start">
        {/* Left: positioning + section links */}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-graphite-muted">
            have a fresh idea?
          </p>
          <h2 className="mt-3 max-w-sm font-display-expanded text-3xl leading-[0.95] tracking-tight text-graphite sm:text-4xl">
            <Words text="say what you need. vegabots gets it done." play={seen} />
          </h2>

          <nav
            aria-label="Footer"
            className="mt-8 flex flex-col items-start gap-2.5 font-body text-sm text-graphite-muted"
          >
            <a href="#top" className="transition-colors hover:text-graphite">
              Home
            </a>
            <a href="#agents-lookbook" className="transition-colors hover:text-graphite">
              Agents
            </a>
            <a href="#features" className="transition-colors hover:text-graphite">
              Why VegaBots
            </a>
            <a href="#phone" className="transition-colors hover:text-graphite">
              Features
            </a>
            <a href="#connect" className="transition-colors hover:text-graphite">
              Vega Connect
            </a>
            <a href="#download" className="transition-colors hover:text-graphite">
              Download
            </a>
          </nav>
        </div>

        {/* Center: wordmark */}
        <div className="hidden md:flex md:justify-center md:pt-1">
          <span className="font-display uppercase text-base tracking-[0.2em] text-graphite">
            VegaBots
          </span>
        </div>

        {/* Right: contact */}
        <div className="md:text-right">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-graphite-muted">
            say hey
          </p>
          <p className="mt-3 font-display-expanded text-2xl leading-[1.05] tracking-tight text-graphite sm:text-3xl">
            <Words text="let’s team up!" play={seen} delay={200} />
            <br />
            <Words text="bring us your idea*" play={seen} delay={400} />
          </p>
          <p className="mt-3 font-body text-xs leading-relaxed text-graphite-muted">
            *good things start with one spark. let&apos;s make yours.
          </p>

          <div className="mt-6 flex items-center gap-2 md:justify-end">
            {socials.map(({ label, href, Icon }) => (
              <a key={label} href={href} aria-label={label} className={socialLinkClass}>
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
          
      {/* Large mascot anchored to the bottom edge, cropped by the footer */}
      <div className="relative -mt-2 flex justify-center sm:-mt-4">
        <div className="-mb-8 sm:-mb-10 lg:-mb-12">
          <FooterMascot />
        </div>
      </div>

      <div className="mt-2 flex flex-col gap-3 border-t border-graphite/15 p-3 font-sans text-xs text-graphite-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {site.year} {site.name}. All rights reserved.
        </p>
        <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-graphite">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </div>
  </footer>
  );
}
