import React from 'react';
import { site } from '../downloads';

export const Footer: React.FC = () => (
  <footer className="w-full bg-graphite text-white px-6 sm:px-10 lg:px-16 py-12">
    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
      <div>
        <p className="font-display font-black text-3xl tracking-tighter">{site.name}</p>
        <p className="mt-2 font-body text-white/70 max-w-xs">Say what you need. Vega gets it done.</p>
      </div>
      <nav aria-label="Footer" className="flex gap-6 font-sans text-sm font-medium text-white/80">
        <a href="#download" className="hover:text-white">Download</a>
        <a href="#meet-vega" className="hover:text-white">Meet Vega</a>
        <a href="#top" className="hover:text-white">Back to top</a>
      </nav>
    </div>
    <p className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/15 font-sans text-sm text-white/60">
      © {site.year} {site.name}
    </p>
  </footer>
);
