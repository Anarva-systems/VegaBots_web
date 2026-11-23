import React, { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { builds, type Build } from '../downloads';
import { detectOS, type OS } from '../lib/os';

const BuildRow: React.FC<{ build: Build; current: boolean }> = ({ build, current }) => (
  <li
    className={
      'flex items-center justify-between gap-4 px-4 py-4 border-b border-graphite/15 last:border-b-0 ' +
      (current ? 'bg-periwinkle' : 'bg-paper-card')
    }
  >
    <div>
      <p className="font-sans font-bold text-graphite">
        {build.label}
        {current && <span className="ml-2 font-medium text-sm text-graphite-muted">Your system</span>}
      </p>
      <p className="font-body text-sm text-graphite-muted">{build.file}</p>
    </div>
    {build.available ? (
      <a
        href={build.url}
        download
        className="inline-flex items-center gap-2 font-sans font-semibold text-sm px-4 py-2 border border-graphite text-graphite hover:bg-graphite hover:text-white transition-colors"
      >
        <Download size={16} aria-hidden="true" />
        Download
        <span className="sr-only"> Vega for {build.label}</span>
      </a>
    ) : (
      <span className="font-sans text-sm text-graphite-subtle">Coming soon</span>
    )}
  </li>
);

export const DownloadSection: React.FC = () => {
  const [os, setOs] = useState<OS>('unknown');
  useEffect(() => setOs(detectOS()), []);

  const detected = builds.find((b) => b.os === os);
  const isMobile = os === 'android' || os === 'ios';

  let heading = 'Download Vega';
  let blurb = 'Pick your system. Every download is the same Vega.';
  if (detected?.available) {
    heading = `Download Vega for ${detected.label}`;
    blurb = 'We picked this for your system. Other systems are listed beside it.';
  } else if (isMobile && detected) {
    heading = `Vega for ${detected.label} is coming soon`;
    blurb = 'Open this page on your computer to download Vega now.';
  }

  return (
    <section id="download" className="w-full bg-paper text-graphite px-6 sm:px-10 lg:px-16 py-16 sm:py-24 border-b border-graphite/15 scroll-mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div>
          <h2 className="font-display-expanded text-3xl sm:text-5xl text-graphite">{heading}</h2>
          <p className="mt-5 font-body text-lg leading-relaxed text-graphite-muted max-w-md">{blurb}</p>
          {detected?.available && (
            <a
              href={detected.url}
              download
              className="mt-8 inline-flex items-center gap-2 bg-ultramarine text-white font-sans font-bold px-6 py-3 hover:bg-ultramarine-dark transition-colors"
            >
              <Download size={18} aria-hidden="true" />
              Download for {detected.label}
            </a>
          )}
        </div>
        <ul className="border border-graphite/15" aria-label="All downloads">
          {builds.map((b) => (
            <BuildRow key={b.os} build={b} current={b.os === os} />
          ))}
        </ul>
      </div>
    </section>
  );
};
