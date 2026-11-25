import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  Download,
  Laptop,
  Monitor,
  Smartphone,
  Tablet,
  Terminal,
} from 'lucide-react';
import { builds, type Build } from '../downloads';
import { detectOS, type OS } from '../lib/os';
import { LiquidButton } from '../components/ui/LiquidButton';
import { Reveal } from '../components/ui/Reveal';

const platformIcon = (os: Build['os']) => {
  switch (os) {
    case 'windows':
      return Monitor;
    case 'android':
      return Smartphone;
    case 'macos':
      return Laptop;
    case 'linux':
      return Terminal;
    case 'ios':
      return Tablet;
  }
};

const PlatformIcon: React.FC<{ os: Build['os']; size?: number }> = ({ os, size = 22 }) => {
  const Icon = platformIcon(os);
  return <Icon size={size} strokeWidth={1.75} aria-hidden="true" />;
};

const AvailableCard: React.FC<{ build: Build; current: boolean }> = ({ build, current }) => (
  <article
    className={`flex h-full flex-col justify-between gap-6 rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${
      current
        ? 'bg-graphite/[0.035] border-graphite/30'
        : 'bg-paper-card border-graphite/10 hover:border-graphite/25'
    }`}
  >
    <div className="flex items-start justify-between gap-4">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-graphite/10 bg-white text-graphite">
          <PlatformIcon os={build.os} />
        </span>
        <div>
          <h3 className="font-sans text-lg font-bold text-graphite">{build.label}</h3>
          <p className="font-body text-xs text-graphite-muted">{build.file}</p>
        </div>
      </div>
      {current && (
        <span className="rounded-full bg-graphite px-2.5 py-1 text-[10px] font-sans font-semibold uppercase tracking-wider text-white">
          Your system
        </span>
      )}
    </div>

    <LiquidButton
      href={build.url}
      download
      className="self-start"
      aria-label={`Download VegaBots for ${build.label}`}
    >
      <Download size={16} aria-hidden="true" />
      Download for {build.label}
      <ArrowUpRight size={16} aria-hidden="true" />
    </LiquidButton>
  </article>
);

export const DownloadSection: React.FC = () => {
  const [os, setOs] = useState<OS>('unknown');
  useEffect(() => setOs(detectOS()), []);

  const detected = builds.find((b) => b.os === os);
  const available = builds.filter((b) => b.available);

  let heading = 'Download VegaBots';
  let blurb = 'VegaBots is available for Windows and Android today, with more platforms on the way.';
  if (detected?.available) {
    heading = `Download VegaBots for ${detected.label}`;
    blurb = `We spotted ${detected.label}. Grab the installer below, or pick another platform.`;
  } else if (detected) {
    heading = `VegaBots for ${detected.label} is coming soon`;
    blurb = 'Windows and Android builds are ready today. macOS, Linux, and iOS are on the way.';
  }

  return (
    <section
      id="download"
      aria-labelledby="download-title"
      className="relative w-full overflow-hidden bg-white px-6 py-16 text-graphite sm:px-10 sm:py-24 lg:px-16 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-graphite-muted">
            Download · V1.0
          </p>
          <h2
            id="download-title"
            className="mt-3 font-display-expanded text-4xl leading-[0.95] tracking-tight text-graphite sm:text-6xl"
          >
            {heading}
          </h2>
          <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-graphite-muted sm:text-lg">
            {blurb}
          </p>

          {detected?.available && (
            <LiquidButton
              href={detected.url}
              download
              className="mt-8"
              aria-label={`Download VegaBots for ${detected.label}`}
            >
              <Download size={18} aria-hidden="true" />
              Get VegaBots for {detected.label}
            </LiquidButton>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-xs text-graphite-muted">
            <span className="inline-flex items-center gap-1.5">
              <Download size={13} aria-hidden="true" />
              Windows &amp; Android available
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} aria-hidden="true" />
              macOS, Linux &amp; iOS coming soon
            </span>
          </div>
        </Reveal>

        <div className="mt-14 grid max-w-3xl gap-4 sm:mt-16 sm:grid-cols-2">
          {available.map((build, index) => (
            <Reveal key={build.os} delay={index * 90} className="h-full">
              <AvailableCard build={build} current={build.os === os} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
