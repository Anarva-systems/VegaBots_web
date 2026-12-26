import { useEffect, useState } from 'react';
import { StateTag } from '../components/StateTag';
import { RENDERS, TEAMS, type ReadyTeam, type Tone } from '../data/teams';

// Each team starts where the previous one of the same colour stopped, so neighbours differ.
const offsets = new Map<string, number>();
const used: Record<Tone, number> = { slate: 0, clay: 0, moss: 0, sand: 0 };
for (const team of TEAMS) {
  offsets.set(team.id, used[team.tone]);
  used[team.tone] += team.bots.length;
}

const render = (team: ReadyTeam, index: number) =>
  `/renders/team/${team.tone}-${((offsets.get(team.id)! + index) % RENDERS[team.tone]) + 1}.webp`;

const readTeam = () => {
  const value = new URLSearchParams(window.location.search).get('team');
  return TEAMS.find((team) => team.id === value) ?? TEAMS[0];
};

export function Teams() {
  const [team, setTeam] = useState(readTeam);
  const [captain, ...members] = team.bots;

  useEffect(() => {
    const url = new URL(window.location.href);
    if (team === TEAMS[0]) url.searchParams.delete('team');
    else url.searchParams.set('team', team.id);
    window.history.replaceState(null, '', url);
  }, [team]);

  return (
    <section id="agents-lookbook" aria-labelledby="teams-title" className="wrap py-20 sm:py-28">
      <div className="max-w-2xl">
        <h2 id="teams-title" className="title">
          Start with a ready team
        </h2>
        <p className="mt-5 text-lg text-graphite-muted">
          Each team has a Captain and specialists with their own jobs. Or create your own bots and choose their name,
          personality, look, model and tools.
        </p>
        <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-graphite-muted">
          <StateTag state="progress" /> You can browse and add teams in the alpha. Handing work between bots is still
          being finished.
        </p>
      </div>

      <div role="group" aria-label="Choose a team" className="mt-10 flex flex-wrap gap-2">
        {TEAMS.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={option.id === team.id}
            onClick={() => setTeam(option)}
            className="chip"
          >
            {option.name}
          </button>
        ))}
      </div>

      {/* The key restarts the entrance animation when the team changes. */}
      <div key={team.id} className="mt-6 grid gap-4 lg:grid-cols-[5fr_7fr]">
        <article className="rise flex flex-col overflow-hidden rounded-2xl bg-stage">
          <img
            src={render(team, 0)}
            alt=""
            width={640}
            height={640}
            loading="lazy"
            className="mx-auto w-full max-w-md"
          />
          <div className="mt-auto p-6 sm:p-8">
            <h3 className="font-display text-3xl uppercase leading-tight" translate="no">
              {captain.name}
            </h3>
            <p className="mt-1 font-semibold">
              Captain · {captain.role}
            </p>
            <p className="mt-2 text-graphite-muted">{captain.does}</p>
          </div>
        </article>

        <div className="flex flex-col">
          <p className="rise border-b border-graphite pb-5 text-xl font-semibold sm:text-2xl">{team.tagline}</p>
          <ul>
            {members.map((bot, i) => (
              <li
                key={bot.name}
                className="rise flex items-center gap-4 border-b border-line py-4"
                style={{ animationDelay: `${(i + 1) * 80}ms` }}
              >
                <img
                  src={render(team, i + 1)}
                  alt=""
                  width={640}
                  height={640}
                  loading="lazy"
                  className="h-20 w-20 shrink-0 rounded-xl bg-stage sm:h-24 sm:w-24"
                />
                <div>
                  <h4 className="font-bold" translate="no">
                    {bot.name}
                  </h4>
                  <p className="text-sm font-semibold">{bot.role}</p>
                  <p className="text-sm text-graphite-muted">{bot.does}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
