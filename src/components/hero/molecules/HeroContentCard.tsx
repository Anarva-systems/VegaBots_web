import React from 'react';
import { Download, ArrowRight } from 'lucide-react';

export const HeroContentCard: React.FC = () => {
  return (
    <div
      className="absolute bottom-6 left-4 sm:bottom-16 sm:left-16 select-none"
      style={{
        zIndex: 60,
        maxWidth: '430px',
      }}
    >
      {/* <div className="flex items-center gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-white/10 text-emerald-200 border border-white/20 backdrop-blur-sm">
          <Cpu size={13} />
          Personal AI Workspace
        </span>
      </div> */}

      <h1
        className="font-bold uppercase tracking-tight text-2xl sm:text-4xl text-white mb-3"
        style={{ letterSpacing: '0.01em', lineHeight: 1.15 }}
      >
        Your Private Team of AI Agents
      </h1>

      <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-6 font-normal">
        Collaborate with specialized bots across desktop and mobile. Run device tools with your explicit permission, chat completely offline, and bring your own model accounts.
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <a
          href="#download"
          className="inline-flex items-center gap-2 bg-white text-emerald-950 font-semibold text-sm px-6 py-3 rounded-full hover:bg-emerald-100 transition-all duration-150 transform hover:scale-[1.03] shadow-lg focus:outline-none focus:ring-2 focus:ring-white/50 cursor-pointer"
        >
          <Download size={16} />
          <span>Download Vega</span>
        </a>

        <a
          href="#agents-lookbook"
          className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white font-medium text-sm px-5 py-3 rounded-full border border-white/20 transition-all duration-150 backdrop-blur-sm cursor-pointer"
        >
          <span>Meet 49 Bots</span>
          <ArrowRight size={15} />
        </a>
      </div>

      {/* <div className="mt-5 flex items-center gap-4 text-[11px] text-white/75">
        <span className="inline-flex items-center gap-1">
          <ShieldCheck size={14} className="text-emerald-300" />
          Local-first by default
        </span>
        <span>•</span>
        <span>Zero shared API keys</span>
      </div> */}
    </div>
  );
};
