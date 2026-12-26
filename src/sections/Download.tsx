import { builds, type Build } from '../downloads';
import { detectOS } from '../lib/os';

const status: Record<Build['os'], string> = {
  windows: 'In alpha testing',
  android: 'In alpha testing',
  macos: 'Not tested yet',
  linux: 'Not tested yet',
  ios: 'Planned',
};

export function Download() {
  const os = detectOS();
  // The visitor's own platform goes first.
  const ordered = [...builds].sort((a, b) => Number(b.os === os) - Number(a.os === os));

  return (
    <section id="download" aria-labelledby="download-title" className="border-t border-line">
      <div className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="download-title" className="title">
            Get VegaBots
          </h2>
          <p className="mt-5 max-w-md text-lg text-graphite-muted">
            Windows and Android come first. Public releases aren’t out yet; the app is in early alpha.
          </p>
          <img
            src="/renders/team/ink.webp"
            alt=""
            width={640}
            height={640}
            loading="lazy"
            className="mt-6 hidden w-full max-w-sm lg:block"
          />
        </div>

        <ul className="self-start rounded-2xl bg-stage px-5 sm:px-8">
          {ordered.map((build) => (
            <li
              key={build.os}
              className="flex min-h-24 flex-wrap items-center justify-between gap-3 border-b border-graphite/15 py-5 last:border-b-0"
            >
              <div>
                <p className="font-display text-2xl uppercase" translate="no">
                  {build.label}
                </p>
                {build.os === os && <p className="text-sm text-graphite-muted">This device</p>}
              </div>
              {build.available ? (
                <a href={build.url} download className="button-solid">
                  Download for {build.label}
                </a>
              ) : (
                <span className="text-sm font-semibold text-graphite-muted">{status[build.os]}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
