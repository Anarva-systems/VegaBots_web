import { Words } from '../../Words';

export function HeroContentCard() {
  return (
    <div
      className="absolute bottom-6 left-4 right-4 sm:bottom-16 sm:left-16 sm:right-auto"
      style={{ zIndex: 60, maxWidth: '430px' }}
    >
      <h1 className="mb-3 text-2xl font-bold uppercase tracking-[0.01em] text-graphite sm:text-4xl sm:leading-[1.15]">
        <Words text="Your Private Team of AI Agents" delay={250} />
      </h1>

      <p
        className="rise mb-6 text-xs leading-relaxed text-graphite-muted sm:text-sm"
        style={{ animationDelay: '650ms' }}
      >
        Collaborate with specialized bots across desktop and mobile. Run device tools with your explicit permission,
        chat offline with a local model, and bring your own model accounts.
      </p>

      <div className="rise flex flex-wrap items-center gap-3" style={{ animationDelay: '800ms' }}>
        <a
          href="#download"
          className="inline-flex items-center gap-2 rounded-full bg-graphite px-6 py-3 text-sm font-semibold text-white shadow-lg transition duration-150 hover:scale-[1.03] hover:bg-black"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" />
          </svg>
          <span>Download VegaBots</span>
        </a>
      </div>
    </div>
  );
}
