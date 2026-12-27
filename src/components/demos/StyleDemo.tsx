import { at } from './parts';

export function StyleDemo() {
  return (
    <div className="flex h-full flex-col items-center justify-center px-4">
      <p className="d-pop text-xs font-semibold text-graphite-muted">From messages you’ve sent</p>
      <ul className="mt-2 flex flex-wrap justify-center gap-2 text-xs font-semibold">
        {['Greets with “Hi”', 'Gets to the point', 'Short bullets'].map((trait, i) => (
          <li key={trait} className="d-pop rounded-full border border-graphite/25 bg-white px-3 py-1.5" style={at(300 + i * 350)}>
            {trait}
          </li>
        ))}
      </ul>

      <div className="d-pop mt-4 w-full max-w-sm rounded-xl bg-white p-4 text-sm" style={at(1600)}>
        <p className="border-b border-line pb-2 text-xs text-graphite-muted">Follow-up to Priya, written your way</p>
        {['Hi Priya,', '• The report is ready for review', '• I still need your numbers', 'Thanks'].map((line, i) => (
          <p key={line} className="d-type mt-2" style={at(2000 + i * 500)}>
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
