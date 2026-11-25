import React from 'react';
import { Download } from 'lucide-react';

export const HeroContentCard: React.FC = () => {
  return (
    <div
      className="hero-copy-enter absolute bottom-6 left-4 right-4 sm:right-auto sm:bottom-16 sm:left-16 select-none"
      style={{
        zIndex: 60,
        maxWidth: '430px',
      }}
    >
      <h1
        className="font-bold uppercase tracking-tight text-2xl sm:text-4xl text-graphite mb-3"
        style={{ letterSpacing: '0.01em', lineHeight: 1.15 }}
      >
        Your Private Team of AI Agents
      </h1>

      <p className="text-xs sm:text-sm text-graphite-muted leading-relaxed mb-6 font-normal">
        Collaborate with specialized bots across desktop and mobile. Run device tools with your explicit permission, chat completely offline, and bring your own model accounts.
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <a
          href="#download"
          className="inline-flex items-center gap-2 bg-graphite text-white font-semibold text-sm px-6 py-3 rounded-full hover:bg-black transition-all duration-150 transform hover:scale-[1.03] shadow-lg focus:outline-none focus:ring-2 focus:ring-graphite/40 cursor-pointer"
        >
          <Download size={16} />
          <span>Download VegaBots</span>
        </a>
      </div>
    </div>
  );
};
