import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { BOTS, TEAMS, type Bot, type Team as TeamId } from '../data/botsData';
import { BotDialog } from '../components/BotDialog';

type Filter = 'all' | TeamId;

export const renderSrc = (bot: Bot) => `/renders/bots/${bot.id}.webp`;

const readFilter = (): Filter => {
  const value = new URLSearchParams(window.location.search).get('team');
  return TEAMS.some((team) => team.id === value) ? (value as TeamId) : 'all';
};

export function Team() {
  const [filter, setFilter] = useState<Filter>(readFilter);
  const [open, setOpen] = useState<Bot | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (filter === 'all') url.searchParams.delete('team');
    else url.searchParams.set('team', filter);
    window.history.replaceState(null, '', url);
  }, [filter]);

  const choose = (next: Filter) => {
    const doc = document as Document & { startViewTransition?: (update: () => void) => unknown };
    if (doc.startViewTransition) doc.startViewTransition(() => flushSync(() => setFilter(next)));
    else setFilter(next);
  };

  const shown = filter === 'all' ? BOTS : BOTS.filter((bot) => bot.team === filter);
  const options: { id: Filter; label: string }[] = [{ id: 'all', label: 'All bots' }, ...TEAMS];

  return (
    <section id="team" aria-labelledby="team-title" className="wrap py-20 sm:py-28">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="team-title" className="display text-4xl sm:text-6xl">
            Pick your bots
          </h2>
          <p className="mt-4 max-w-lg text-lg text-mute">
            Each one has a job and a starter prompt. Its colour tells you which team it is on.
          </p>
        </div>
        <div role="group" aria-label="Filter by team" className="flex flex-wrap gap-2">
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={filter === option.id}
              onClick={() => choose(option.id)}
              className="min-h-11 rounded-md border border-line px-4 text-sm font-semibold transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
        {shown.map((bot) => {
          const featured = bot.team === 'captain';
          return (
            <li
              key={bot.id}
              style={{ viewTransitionName: `bot-${bot.id}` }}
              className={featured ? 'col-span-2 flex lg:row-span-2' : ''}
            >
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={(event) => {
                  opener.current = event.currentTarget;
                  setOpen(bot);
                }}
                className="group flex w-full flex-col text-left"
              >
                <span
                  className={`flex items-center justify-center overflow-hidden rounded-lg bg-stage ${
                    featured ? 'aspect-square lg:aspect-auto lg:flex-1' : 'aspect-square'
                  }`}
                >
                  <img
                    src={renderSrc(bot)}
                    alt=""
                    width={640}
                    height={640}
                    loading="lazy"
                    className="w-full transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="display mt-3 text-lg sm:text-xl" translate="no">
                  {bot.name}
                </span>
                <span className="text-sm text-mute">{bot.role}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <BotDialog
        bot={open}
        onClose={() => {
          setOpen(null);
          opener.current?.focus();
        }}
      />
    </section>
  );
}
