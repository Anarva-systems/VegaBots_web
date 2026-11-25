import React from 'react';
import { Eye, FileCheck2, ShieldCheck, type LucideIcon } from 'lucide-react';
import { cn } from '../lib/cn';
import { Reveal } from '../components/ui/Reveal';

interface TrustPillar {
  label: string;
  icon: LucideIcon;
}

interface ConnectMethod {
  step: string;
  title: string;
  description: string;
  variant: 'coral' | 'white' | 'neutral' | 'blue';
  artwork: 'oauth' | 'mcp' | 'browser' | 'mobile';
}

const trustPillars: TrustPillar[] = [
  { label: 'Human approval gates', icon: ShieldCheck },
  { label: 'Full audit logs', icon: FileCheck2 },
  { label: 'Inspectable memory', icon: Eye },
];

const methods: ConnectMethod[] = [
  {
    step: '01',
    title: 'Official APIs & OAuth',
    description: 'Direct, permitted access wherever an integration already exists.',
    variant: 'coral',
    artwork: 'oauth',
  },
  {
    step: '02',
    title: 'Local & remote MCP',
    description: 'Connect tools and data through Model Context Protocol servers.',
    variant: 'white',
    artwork: 'mcp',
  },
  {
    step: '03',
    title: 'Isolated browser sessions',
    description: 'User-authenticated sessions without sharing credentials with the agent.',
    variant: 'neutral',
    artwork: 'browser',
  },
  {
    step: '04',
    title: 'Native mobile intents',
    description: 'Android intents and iOS App Intents or Siri actions, synced in real time.',
    variant: 'blue',
    artwork: 'mobile',
  },
];

const variantStyles: Record<
  ConnectMethod['variant'],
  { card: string; step: string; title: string; description: string }
> = {
  coral: {
    card: 'bg-[#fb414a] text-white shadow-[0_10px_30px_-12px_rgba(251,65,74,0.45)]',
    step: 'bg-white/[0.18] text-white border border-white/25',
    title: 'text-white',
    description: 'text-white/90',
  },
  white: {
    card: 'bg-white text-neutral-950 border border-neutral-200/80 shadow-[0_12px_32px_-16px_rgba(15,23,42,0.14)]',
    step: 'bg-neutral-100 text-neutral-800 border border-neutral-200',
    title: 'text-neutral-950',
    description: 'text-neutral-600',
  },
  neutral: {
    card: 'bg-[#f5f5f5] text-neutral-950 border border-neutral-200/70 shadow-[0_10px_28px_-16px_rgba(15,23,42,0.12)]',
    step: 'bg-white text-neutral-800 border border-neutral-200/90',
    title: 'text-neutral-950',
    description: 'text-neutral-600',
  },
  blue: {
    card: 'bg-[#408cff] text-white shadow-[0_10px_30px_-12px_rgba(64,140,255,0.45)]',
    step: 'bg-white/[0.18] text-white border border-white/25',
    title: 'text-white',
    description: 'text-white/90',
  },
};

const artworkClass = 'h-36 w-36 sm:h-44 sm:w-44';

const CardArtwork: React.FC<{ type: ConnectMethod['artwork'] }> = ({ type }) => {
  switch (type) {
    case 'oauth':
      return (
        <svg viewBox="0 0 180 170" fill="none" aria-hidden="true" className={artworkClass}>
          <defs>
            <linearGradient id="oauthShield" x1="25" y1="15" x2="140" y2="155" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fff9f6" />
              <stop offset="55%" stopColor="#f3ddd4" />
              <stop offset="100%" stopColor="#d9b2a4" />
            </linearGradient>
            <radialGradient id="oauthOrb" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#ff8a73" />
              <stop offset="55%" stopColor="#df352f" />
              <stop offset="100%" stopColor="#941819" />
            </radialGradient>
            <filter id="oauthShadow" x="-15%" y="-15%" width="140%" height="140%">
              <feDropShadow dx="-6" dy="10" stdDeviation="8" floodColor="#7a1118" floodOpacity="0.35" />
            </filter>
          </defs>
          <g filter="url(#oauthShadow)">
            <path
              d="M90 18L142 36V84C142 119 119 144 90 156C61 144 38 119 38 84V36L90 18Z"
              fill="url(#oauthShield)"
            />
            <path
              d="M90 29L132 44V83C132 111 113 132 90 142C67 132 48 111 48 83V44L90 29Z"
              fill="#ffffff"
              fillOpacity="0.45"
            />
            <circle cx="90" cy="76" r="13" fill="#e24148" />
            <path d="M84 85L80 107H100L96 85H84Z" fill="#e24148" />
          </g>
          <g filter="url(#oauthShadow)">
            <circle cx="136" cy="134" r="28" fill="url(#oauthOrb)" />
            <ellipse cx="127" cy="123" rx="9" ry="5" transform="rotate(-28 127 123)" fill="#ffffff" fillOpacity="0.35" />
            <path
              d="M126 134L133 141L147 127"
              stroke="#fff5f2"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case 'mcp':
      return (
        <svg viewBox="0 0 180 175" fill="none" aria-hidden="true" className={artworkClass}>
          <defs>
            <linearGradient id="mcpTop" x1="40" y1="20" x2="140" y2="95" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#52525b" />
              <stop offset="100%" stopColor="#27272a" />
            </linearGradient>
            <linearGradient id="mcpLeft" x1="30" y1="60" x2="95" y2="155" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3f3f46" />
              <stop offset="100%" stopColor="#18181b" />
            </linearGradient>
            <linearGradient id="mcpRight" x1="95" y1="60" x2="155" y2="155" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#27272a" />
              <stop offset="100%" stopColor="#09090b" />
            </linearGradient>
            <filter id="mcpShadow" x="-15%" y="-15%" width="140%" height="140%">
              <feDropShadow dx="-4" dy="10" stdDeviation="8" floodColor="#09090b" floodOpacity="0.22" />
            </filter>
          </defs>
          <g filter="url(#mcpShadow)">
            <polygon points="96,92 152,118 96,144 40,118" fill="url(#mcpTop)" />
            <polygon points="40,118 96,144 96,166 40,140" fill="url(#mcpLeft)" />
            <polygon points="152,118 96,144 96,166 152,140" fill="url(#mcpRight)" />
            <polygon points="96,56 146,80 96,104 46,80" fill="url(#mcpTop)" />
            <polygon points="46,80 96,104 96,122 46,98" fill="url(#mcpLeft)" />
            <polygon points="146,80 96,104 96,122 146,98" fill="url(#mcpRight)" />
            <polygon points="96,24 134,42 96,60 58,42" fill="url(#mcpTop)" />
            <polygon points="58,42 96,60 96,76 58,58" fill="url(#mcpLeft)" />
            <polygon points="134,42 96,60 96,76 134,58" fill="url(#mcpRight)" />
            <circle cx="72" cy="101" r="3.5" fill="#e4e4e7" />
            <circle cx="84" cy="107" r="3.5" fill="#a1a1aa" />
            <circle cx="118" cy="139" r="3.5" fill="#e4e4e7" />
            <circle cx="130" cy="133" r="3.5" fill="#71717a" />
          </g>
        </svg>
      );

    case 'browser':
      return (
        <svg viewBox="0 0 190 170" fill="none" aria-hidden="true" className="h-36 w-40 sm:h-44 sm:w-48">
          <defs>
            <linearGradient id="browserBody" x1="25" y1="25" x2="175" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3f3f46" />
              <stop offset="50%" stopColor="#232327" />
              <stop offset="100%" stopColor="#111113" />
            </linearGradient>
            <linearGradient id="browserHeader" x1="25" y1="25" x2="165" y2="55" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#52525b" />
              <stop offset="100%" stopColor="#27272a" />
            </linearGradient>
            <linearGradient id="lockRed" x1="88" y1="74" x2="132" y2="128" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ff5b62" />
              <stop offset="100%" stopColor="#d92630" />
            </linearGradient>
            <filter id="browserShadow" x="-15%" y="-15%" width="140%" height="140%">
              <feDropShadow dx="-6" dy="12" stdDeviation="9" floodColor="#09090b" floodOpacity="0.28" />
            </filter>
          </defs>
          <g filter="url(#browserShadow)" transform="rotate(-7 95 95)">
            <rect x="24" y="34" width="146" height="118" rx="18" fill="url(#browserBody)" />
            <path
              d="M24 52C24 42.0589 32.0589 34 42 34H152C161.941 34 170 42.0589 170 52V62H24V52Z"
              fill="url(#browserHeader)"
            />
            <circle cx="44" cy="48" r="4.5" fill="#fb414a" />
            <circle cx="58" cy="48" r="4.5" fill="#71717a" />
            <circle cx="72" cy="48" r="4.5" fill="#52525b" />
            <rect x="88" y="43" width="62" height="10" rx="5" fill="#18181b" fillOpacity="0.7" />
            <rect
              x="40"
              y="76"
              width="114"
              height="62"
              rx="12"
              fill="#18181b"
              stroke="#52525b"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
            <path
              d="M87 96V90C87 83.9249 91.9249 79 98 79C104.075 79 109 83.9249 109 90V96"
              stroke="#e4e4e7"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <rect x="80" y="95" width="36" height="28" rx="8" fill="url(#lockRed)" />
            <circle cx="98" cy="108" r="3.5" fill="#ffffff" />
          </g>
        </svg>
      );

    case 'mobile':
      return (
        <svg viewBox="0 0 180 175" fill="none" aria-hidden="true" className={artworkClass}>
          <defs>
            <linearGradient id="phoneBody" x1="35" y1="20" x2="145" y2="165" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="65%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
            <linearGradient id="intentPill" x1="56" y1="85" x2="128" y2="112" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#408cff" />
              <stop offset="100%" stopColor="#1d5fd1" />
            </linearGradient>
            <filter id="mobileShadow" x="-15%" y="-15%" width="140%" height="140%">
              <feDropShadow dx="-6" dy="10" stdDeviation="8" floodColor="#0f2f6b" floodOpacity="0.32" />
            </filter>
          </defs>
          <g filter="url(#mobileShadow)" transform="rotate(-10 95 95)">
            <rect x="46" y="20" width="94" height="150" rx="20" fill="url(#phoneBody)" />
            <rect x="54" y="30" width="78" height="130" rx="13" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
            <rect x="78" y="37" width="30" height="6" rx="3" fill="#1e293b" />
            <rect x="63" y="56" width="60" height="30" rx="9" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.2" />
            <circle cx="77" cy="71" r="7" fill="url(#intentPill)" />
            <path d="M77 67V75M73 71H81" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
            <rect x="89" y="66" width="26" height="4" rx="2" fill="#334155" />
            <rect x="89" y="74" width="18" height="3.5" rx="1.75" fill="#94a3b8" />
            <rect x="63" y="95" width="60" height="24" rx="8" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.2" />
            <rect x="71" y="104" width="32" height="4" rx="2" fill="#475569" />
            <circle cx="112" cy="107" r="4.5" fill="#22c55e" />
            <rect x="63" y="128" width="60" height="18" rx="9" fill="url(#intentPill)" />
            <rect x="77" y="135" width="32" height="4" rx="2" fill="#ffffff" fillOpacity="0.9" />
          </g>
        </svg>
      );
  }
};

export const ConnectSection: React.FC = () => (
  <section
    id="connect"
    aria-labelledby="connect-title"
    className="w-full bg-white px-6 py-16 text-graphite sm:px-10 sm:py-24 lg:px-16 scroll-mt-24"
  >
    <div className="mx-auto max-w-6xl">
      <Reveal className="mb-10 max-w-3xl sm:mb-14">
        <span className="inline-flex items-center rounded-full border border-graphite/15 bg-paper-card px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-wide text-graphite">
          Vega Connect
        </span>

        <h2
          id="connect-title"
          className="mt-4 font-sans text-3xl font-bold tracking-tight text-graphite sm:text-4xl lg:text-5xl"
        >
          Four ways in. No password sharing.
        </h2>

        <p className="mt-4 font-body text-base leading-relaxed text-graphite-muted sm:text-lg">
          Connect the apps you already use through the safest available path, with explicit
          approval before anything high-impact happens.
        </p>

        <ul className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
          {trustPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <li
                key={pillar.label}
                className="inline-flex items-center gap-2 rounded-full border border-graphite/15 bg-white px-3.5 py-1.5 font-sans text-sm font-medium text-graphite shadow-sm"
              >
                <Icon className="h-4 w-4 text-[#408cff]" aria-hidden="true" />
                <span>{pillar.label}</span>
              </li>
            );
          })}
        </ul>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
        {methods.map((method, index) => {
          const styles = variantStyles[method.variant];

          return (
            <Reveal key={method.step} delay={index * 80} className="h-full">
            <article
              className={cn(
                'group relative flex h-full min-h-[250px] scroll-mt-24 flex-col justify-between overflow-hidden rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 sm:min-h-[270px] sm:p-8',
                styles.card,
              )}
            >
              <div className="relative z-10 max-w-[74%] sm:max-w-[70%]">
                <span
                  className={cn(
                    'inline-flex items-center rounded-md px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wider',
                    styles.step,
                  )}
                >
                  {method.step}
                </span>

                <h3
                  className={cn(
                    'mt-3.5 font-sans text-2xl font-bold tracking-tight sm:text-[1.7rem] sm:leading-tight',
                    styles.title,
                  )}
                >
                  {method.title}
                </h3>

                <p className={cn('mt-2.5 font-body text-sm leading-relaxed sm:text-[0.95rem]', styles.description)}>
                  {method.description}
                </p>
              </div>

              <div className="pointer-events-none absolute -right-2 -bottom-3 z-0 transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-105 sm:-right-1 sm:-bottom-2">
                <CardArtwork type={method.artwork} />
              </div>
            </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);
