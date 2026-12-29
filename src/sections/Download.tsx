import { builds, type Build } from '../downloads';
import { detectOS } from '../lib/os';

const bots = ['slate-1', 'clay-1', 'moss-1', 'sand-1'];

function Action({ build }: { build: Build }) {
  return build.available ? (
    <a href={build.url} download className="button bg-white text-graphite hover:bg-stage">
      Download for {build.label}
    </a>
  ) : (
    <span className="inline-flex min-h-10 items-center rounded-full border border-white/30 px-4 text-sm font-semibold">
      Coming soon
    </span>
  );
}

export function Download() {
  const os = detectOS();
  // The visitor's own platform goes first within each group.
  const ordered = [...builds].sort((a, b) => Number(b.os === os) - Number(a.os === os));
  const first = ordered.filter((build) => build.os === 'windows' || build.os === 'android');
  const later = ordered.filter((build) => !first.includes(build));

  return (
    <section id="download" aria-labelledby="download-title" className="bg-graphite text-white">
      <div className="wrap py-20 sm:py-28">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <div>
            <h2 id="download-title" className="title sm:text-8xl">
              Get VegaBots
            </h2>
            <p className="mt-6 max-w-md text-lg text-white/75">
              VegaBots is a pre-launch prototype, so downloads aren’t open yet. Windows and Android come first.
            </p>
          </div>
          <div className="flex justify-center lg:justify-end" aria-hidden="true">
            {bots.map((bot) => (
              <img key={bot} src={`/renders/team/${bot}.webp`} alt="" width={640} height={640} loading="lazy" className="-mx-[1%] h-auto w-1/4 max-w-[150px]" />
            ))}
          </div>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {first.map((build) => (
            <li key={build.os} className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white/10 p-6 sm:p-8">
              <div>
                <p className="font-display text-3xl uppercase sm:text-4xl" translate="no">
                  {build.label}
                </p>
                {build.os === os && <p className="text-sm text-white/75">This device</p>}
              </div>
              <Action build={build} />
            </li>
          ))}
        </ul>
        <ul className="mt-4 grid gap-x-10 sm:grid-cols-3">
          {later.map((build) => (
            <li key={build.os} className="flex min-h-20 flex-wrap items-center justify-between gap-2 border-t border-white/20 py-4">
              <div>
                <p className="font-semibold" translate="no">
                  {build.label}
                </p>
                {build.os === os && <p className="text-sm text-white/75">This device</p>}
              </div>
              <span className="text-sm text-white/75">{build.available ? <Action build={build} /> : 'Coming soon'}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
