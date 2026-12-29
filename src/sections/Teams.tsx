import { useEffect, useState } from 'react';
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
  // The Captain stands in the middle of the line-up.
  const middle = Math.floor(members.length / 2);
  const lineup = [...members.slice(0, middle), captain, ...members.slice(middle)];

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
        <p className="mt-6 text-lg text-graphite-muted">
          Each team is designed around a Captain and specialists with their own jobs. Or create your own bots and choose
          their name, personality, look, model and tools.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[230px_1fr] lg:gap-10">
        {/* A swipeable row on small screens, a list beside the stage on large ones. */}
        <div
          role="group"
          aria-label="Choose a team"
          className="-mx-5 flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 py-1 sm:-mx-10 sm:scroll-px-10 sm:px-10 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:p-0"
        >
          {TEAMS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={option.id === team.id}
              onClick={() => setTeam(option)}
              className="chip shrink-0 snap-start whitespace-nowrap lg:rounded-xl lg:border-transparent lg:text-left"
            >
              {option.name}
            </button>
          ))}
        </div>

        {/* The key restarts the entrance animation when the team changes. */}
        <div key={team.id} className="min-w-0">
          <div className="overflow-hidden rounded-3xl bg-stage px-3 pt-6 sm:px-8 sm:pt-10">
            <p className="rise mx-auto max-w-xl text-center text-lg font-semibold sm:text-2xl">{team.tagline}</p>
            <ul className="mt-2 flex items-end justify-center pb-3 sm:pb-6" aria-hidden="true">
              {lineup.map((bot, i) => {
                const lead = bot === captain;
                return (
                  <li
                    key={bot.name}
                    className={`rise -mx-[2%] ${lead ? 'relative z-10 w-[36%] max-w-[300px]' : 'w-[22%] max-w-[190px]'}`}
                    style={{ animationDelay: `${i * 70}ms` }}
                  >
                    <img
                      src={render(team, team.bots.indexOf(bot))}
                      alt=""
                      width={640}
                      height={640}
                      className="h-auto w-full"
                    />
                  </li>
                );
              })}
            </ul>
          </div>

          <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {team.bots.map((bot) => (
              <li
                key={bot.name}
                className={`border-t py-4 ${bot === captain ? 'border-graphite sm:col-span-2' : 'border-line'}`}
              >
                <h3 className="font-bold" translate="no">
                  {bot.name}
                </h3>
                <p className="text-sm font-semibold">{bot === captain ? `Captain · ${bot.role}` : bot.role}</p>
                <p className="mt-1 text-sm text-graphite-muted">{bot.does}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
