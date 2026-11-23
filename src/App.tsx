import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './sections/HeroSection';
import { BotsLookbookSection } from './sections/BotsLookbookSection';
import { DownloadSection } from './sections/DownloadSection';
import { VegaSection } from './sections/VegaSection';
import { Footer } from './sections/Footer';

export const App: React.FC = () => (
  <div className="relative min-h-screen bg-paper text-graphite selection:bg-periwinkle selection:text-graphite">
    <Navbar />
    <main id="main-content">
      <HeroSection />
      <BotsLookbookSection />
      <DownloadSection />
      <VegaSection />
    </main>
    <Footer />
  </div>
);

export default App;
