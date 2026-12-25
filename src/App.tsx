import { Nav } from './components/Nav';
import { Hero } from './sections/Hero';
import { Team } from './sections/Team';
import { Approvals } from './sections/Approvals';
import { Features } from './sections/Features';
import { Download } from './sections/Download';
import { Footer } from './sections/Footer';

export function App() {
  return (
    <>
      <a
        href="#team"
        className="sr-only z-50 bg-ink px-4 py-3 font-semibold text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Team />
        <Approvals />
        <Features />
        <Download />
      </main>
      <Footer />
    </>
  );
}

export default App;
