import { useState } from 'react';
import { StateTag } from '../components/StateTag';
import { FEATURES, STATE_LABEL, type State } from '../data/features';

type Filter = 'all' | State;

const total = (state: Filter) =>
  FEATURES.flatMap((group) => group.items).filter((item) => state === 'all' || item.state === state).length;

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Everything' },
  { id: 'built', label: STATE_LABEL.built },
  { id: 'progress', label: STATE_LABEL.progress },
  { id: 'planned', label: STATE_LABEL.planned },
];

export function Features() {
  const [filter, setFilter] = useState<Filter>('all');
  // Phones start with the first group open so the list stays short.
  const [wide] = useState(() => window.matchMedia('(min-width: 768px)').matches);
  const [open, setOpen] = useState(() => new Set(FEATURES.filter((_, i) => wide || i === 0).map((g) => g.title)));

  const toggle = (title: string, isOpen: boolean) =>
    setOpen((current) => {
      if (current.has(title) === isOpen) return current;
      const next = new Set(current);
      if (isOpen) next.add(title);
      else next.delete(title);
      return next;
    });

  const groups = FEATURES.map((group) => ({
    ...group,
    items: group.items.filter((item) => filter === 'all' || item.state === filter),
  })).filter((group) => group.items.length > 0);

  return (
    <section id="features" aria-labelledby="features-title" className="wrap py-20 sm:py-28">
      <div className="max-w-2xl">
        <h2 id="features-title" className="title">
          Everything in VegaBots
        </h2>
        <p className="mt-5 text-lg text-graphite-muted">
          VegaBots is in early alpha, so each feature says where it stands. “Built” means it is in the app. Some still
          need testing on more devices and accounts.
        </p>
      </div>

      <div role="group" aria-label="Filter by progress" className="mt-8 flex flex-wrap gap-2">
        {filters.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={filter === option.id}
            onClick={() => setFilter(option.id)}
            className="chip"
          >
            {option.label} <span className="font-normal tabular-nums">{total(option.id)}</span>
          </button>
        ))}
      </div>

      <div className="mt-10 border-t border-graphite">
        {groups.map((group) => (
          <details
            key={group.title}
            // A filtered list opens every group, so no match stays hidden.
            open={filter !== 'all' || open.has(group.title)}
            onToggle={(event) => filter === 'all' && toggle(group.title, event.currentTarget.open)}
            className="group border-b border-line"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 [&::-webkit-details-marker]:hidden">
              <h3 className="font-display text-2xl uppercase sm:text-3xl">{group.title}</h3>
              <span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <ul className="grid gap-x-12 pb-6 md:grid-cols-2">
              {group.items.map((item) => (
                <li key={item.name} className="flex items-start justify-between gap-4 border-t border-line py-4">
                  <div>
                    <h4 className="font-bold">{item.name}</h4>
                    {item.text && <p className="mt-1 text-sm text-graphite-muted">{item.text}</p>}
                  </div>
                  <StateTag state={item.state} />
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
