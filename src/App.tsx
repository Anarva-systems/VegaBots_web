import { Nav } from './components/Nav';
import { HeroSection } from './sections/HeroSection';
import { Teams } from './sections/Teams';
import { Control } from './sections/Control';
import { Features } from './sections/Features';
import { Connect } from './sections/Connect';
import { Download } from './sections/Download';
import { Footer } from './sections/Footer';

export function App() {
  return (
    <>
      <a
        href="#agents-lookbook"
        className="sr-only bg-graphite px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80]"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <HeroSection />
        <Teams />
        <Control />
        <Features />
        <Connect />
        <Download />
      </main>
      <Footer />
    </>
  );
}

export default App;
