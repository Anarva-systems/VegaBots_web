import React from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '../lib/cn';
import { Reveal } from '../components/ui/Reveal';

interface Pillar {
  title: string;
  description: string;
  highlights: string[];
  bgColor: string;
  image: string;
  imageAlt: string;
  layout: 'wide' | 'narrow' | 'full';
}

const pillars: Pillar[] = [
  {
    title: 'Unified cross-device workspace',
    description:
      'Full parity across desktop and mobile — start a multi-agent workflow on Windows or macOS, then review and approve actions on Android or iOS.',
    highlights: ['Windows & macOS', 'Android & iOS', 'Live approvals'],
    bgColor: 'bg-[#2f7d75]',
    image: '/images/why-devices.jpg',
    imageAlt: 'Laptop and phone sharing the same synced workspace',
    layout: 'wide',
  },
  {
    title: 'Controlled multi-agent orchestration',
    description:
      'Complex goals become trackable tasks with shared state, retries, and strict guards against runaway recursive agent loops.',
    highlights: ['DAG task graph', 'Retry policies', 'Loop guards'],
    bgColor: 'bg-[#d96743]',
    image: '/images/why-network.jpg',
    imageAlt: 'Interconnected nodes representing a task graph',
    layout: 'narrow',
  },
  {
    title: 'Vega Connect',
    description:
      'Work with existing software without sharing passwords — falling back from OAuth and MCP to isolated, user-authenticated browser sessions.',
    highlights: ['OAuth & APIs', 'MCP servers', 'Isolated sessions'],
    bgColor: 'bg-[#257ad1]',
    image: '/images/why-connect.jpg',
    imageAlt: 'USB-C hub with cables connected to multiple ports',
    layout: 'narrow',
  },
  {
    title: 'Hybrid execution engine',
    description:
      'Picks the cheapest, safest execution path first — deterministic code and native OS APIs before browser or desktop computer-use.',
    highlights: ['Deterministic code', 'Native OS APIs', 'Computer-use fallback'],
    bgColor: 'bg-[#6549e8]',
    image: '/images/why-code.jpg',
    imageAlt: 'Floating translucent code panels representing execution paths',
    layout: 'wide',
  },
  {
    title: 'Sustainable model gateway',
    description:
      'Complexity-based routing sends small models to intent work and frontier models to heavy reasoning, with local inference, BYOK, and hard credit ceilings.',
    highlights: ['Complexity routing', 'Local inference', 'BYOK', 'Credit ceilings'],
    bgColor: 'bg-[#1e293b]',
    image: '/images/why-gateway.jpg',
    imageAlt: 'Server gateway rack under a protective glass dome',
    layout: 'full',
  },
];

const colSpanByLayout: Record<Pillar['layout'], string> = {
  wide: 'md:col-span-7',
  narrow: 'md:col-span-5',
  full: 'md:col-span-12',
};

export const WhySection: React.FC = () => (
  <section
    id="why"
    aria-labelledby="why-title"
    className="w-full bg-white px-6 py-16 text-graphite sm:px-10 sm:py-24 lg:px-16 scroll-mt-24"
  >
    <div className="mx-auto max-w-7xl">
      <Reveal className="mb-10 flex flex-col items-start justify-between gap-6 md:mb-14 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-graphite-muted">
            Why VegaBots
          </p>
          <h2
            id="why-title"
            className="mt-3 font-display-expanded text-3xl leading-[0.95] tracking-tight text-graphite sm:text-5xl"
          >
            Built for reliable,
            <br className="hidden sm:inline" /> cross-device AI workflows.
          </h2>
          <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-graphite-muted sm:text-lg">
            Five architectural pillars combining deterministic execution, zero-friction
            connectivity, and sustainable model economics.
          </p>
        </div>

        <a
          href="#connect"
          className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-graphite px-5 py-3 font-sans text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-graphite/40 focus-visible:ring-offset-2"
        >
          Explore architecture
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </a>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 lg:gap-6">
        {pillars.map((pillar, index) => {
          const isFull = pillar.layout === 'full';

          return (
            <Reveal
              key={pillar.title}
              delay={index * 70}
              className={cn('h-full', colSpanByLayout[pillar.layout])}
            >
            <article
              className={cn(
                'group relative flex h-full min-h-[440px] flex-col justify-between overflow-hidden rounded-[2rem] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl',
                pillar.bgColor,
                isFull && 'md:min-h-[360px] md:flex-row md:items-stretch',
              )}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/25"
              />

              <div
                className={cn(
                  'relative z-20 flex flex-col gap-3 p-6 sm:p-8',
                  isFull ? 'justify-center md:w-1/2 lg:p-10' : 'pb-5',
                )}
              >
                <h3 className="font-sans text-2xl font-bold tracking-tight text-white sm:text-[1.7rem]">
                  {pillar.title}
                </h3>

                <p className="max-w-xl font-body text-sm leading-relaxed text-white/90">
                  {pillar.description}
                </p>

                <ul className="mt-2 flex flex-wrap gap-2">
                  {pillar.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-black/20 px-3 py-1 font-sans text-xs font-medium text-white/95"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={cn(
                  'relative z-10 overflow-hidden border-white/20',
                  isFull
                    ? 'mx-6 mb-6 h-52 rounded-2xl border shadow-xl md:my-7 md:mr-7 md:ml-0 md:h-auto md:w-1/2'
                    : 'mx-5 mt-auto h-44 rounded-t-2xl border-x border-t shadow-2xl sm:mx-7 sm:h-52 lg:h-56',
                )}
              >
                <img
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);
