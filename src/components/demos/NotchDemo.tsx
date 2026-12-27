import { at } from './parts';

export function NotchDemo() {
  return (
    <div className="flex h-full flex-col items-center px-4">
      <div className="d-notch flex h-9 w-56 items-center justify-center gap-2 rounded-b-2xl bg-graphite text-xs font-semibold text-white">
        <img src="/renders/team/ink.webp" alt="" className="h-7 w-7 rounded-full bg-white object-cover" />
        Vega
      </div>

      <div className="d-open mt-3 w-full max-w-sm rounded-xl bg-white p-4 text-sm" style={at(900)}>
        <p className="d-type rounded-lg border border-graphite/25 px-3 py-2" style={at(1500)}>
          Draft my update for this week
        </p>
        <p className="d-pop mt-3 text-graphite-muted" style={at(2700)}>
          Reading this week’s notes
        </p>
        <p className="d-pop mt-2 font-semibold" style={at(3600)}>
          Draft ready for you to review
        </p>
      </div>

      <div className="d-pop mt-auto mb-16 w-full max-w-sm space-y-2" aria-hidden="true" style={at(200)}>
        <p className="text-center text-xs text-graphite-muted">Your app stays open behind it</p>
        <span className="block h-2 w-full rounded bg-graphite/15" />
        <span className="block h-2 w-4/5 rounded bg-graphite/15" />
      </div>
    </div>
  );
}
