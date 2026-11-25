import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './sections/HeroSection';
import { BotsLookbookSection } from './sections/BotsLookbookSection';
import { WhySection } from './sections/WhySection';
import { ConnectSection } from './sections/ConnectSection';
import { DownloadSection } from './sections/DownloadSection';
import { Footer } from './sections/Footer';

export const App: React.FC = () => (
  <div className="relative min-h-screen bg-paper text-graphite selection:bg-graphite/15 selection:text-graphite">
    <Navbar />
    <main id="main-content">
      <HeroSection />
      <BotsLookbookSection />
      <WhySection />
      <ConnectSection />
      <DownloadSection />
    </main>
    <Footer />
  </div>
);

export default App;
