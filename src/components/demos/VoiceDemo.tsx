import { at } from './parts';

const bars = [10, 18, 28, 16, 34, 22, 30, 14, 26, 18, 10];

export function VoiceDemo() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 px-4">
      <p className="d-pop font-display text-3xl uppercase sm:text-4xl">“Hey Vega”</p>

      <div className="flex h-10 items-center gap-1.5">
        {bars.map((height, i) => (
          <span key={i} className="d-wave w-1.5 rounded-full bg-graphite" style={{ height, ...at(i * 70) }} />
        ))}
      </div>

      <div className="d-open w-full max-w-sm rounded-xl bg-white p-4 text-sm" style={at(2000)}>
        <div className="flex items-center gap-3 border-b border-line pb-3">
          <img src="/renders/team/ink.webp" alt="" className="h-9 w-9 rounded-full bg-stage object-cover" />
          <span className="font-bold">Vega is listening</span>
        </div>
        <p className="d-type ml-auto mt-3 w-fit max-w-full rounded-2xl bg-stage px-3 py-2" style={at(2700)}>
          Draft a follow-up asking Priya to approve the plan
        </p>
        <p className="d-pop mt-2" style={at(3600)}>
          Here’s a draft. I haven’t sent it.
        </p>
      </div>
    </div>
  );
}
