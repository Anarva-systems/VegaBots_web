import { site } from '../downloads';

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="wrap pb-[calc(2rem+env(safe-area-inset-bottom))] pt-16">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="display max-w-md text-3xl">Say what you need. Your bots get to work.</p>
          <ul className="space-y-2 font-medium">
            <li>
              <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                {site.email}
              </a>
            </li>
            <li>
              <a href="#top" className="text-paper/70 hover:text-paper">
                Back to top
              </a>
            </li>
          </ul>
        </div>
        <p className="display mt-16 text-[17vw] leading-none min-[1320px]:text-[14rem]" translate="no" aria-hidden="true">
          VegaBots
        </p>
        <p className="mt-6 text-sm text-paper/60">
          © {site.year} {site.name}
        </p>
      </div>
    </footer>
  );
}
