import { STATE_LABEL, type State } from '../data/features';

// Told apart by shape and words, not colour.
const styles: Record<State, string> = {
  built: 'border-graphite bg-graphite text-white',
  progress: 'border-graphite/45 text-graphite',
  planned: 'border-dashed border-graphite/45 text-graphite-muted',
};

export function StateTag({ state }: { state: State }) {
  return (
    <span className={`shrink-0 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold ${styles[state]}`}>
      {STATE_LABEL[state]}
    </span>
  );
}
