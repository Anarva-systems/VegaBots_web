import { at, Cursor } from './parts';

export function ComputerDemo() {
  return (
    <div className="grid h-full grid-cols-2 gap-3 px-3 pt-4 sm:gap-4 sm:px-6 sm:pt-6">
      <div className="relative rounded-xl bg-white p-3 sm:p-4">
        <p className="border-b border-line pb-2 text-xs font-bold">You, doing your own work</p>
        {[90, 75, 85, 60, 80, 50].map((width, i) => (
          <span key={i} className="d-type mt-3 block h-2 rounded bg-graphite/25" style={{ width: `${width}%`, ...at(300 + i * 600) }} />
        ))}
        <Cursor fill="#000" className="d-you absolute left-[58%] top-[68%]" />
      </div>

      <div className="relative rounded-xl border-2 border-graphite bg-white p-3 sm:p-4">
        <p className="border-b border-line pb-2 text-xs font-bold">Vega, writing the update</p>
        {[55, 95, 80, 90, 40].map((width, i) => (
          <span key={i} className="d-type mt-3 block h-2 rounded bg-[#9C5A43]" style={{ width: `${width}%`, ...at(700 + i * 600) }} />
        ))}
        <span className="d-press mt-4 inline-block rounded-full bg-graphite px-3 py-1.5 text-xs font-semibold text-white" style={at(3700)}>
          Ready to review
        </span>
        <span className="d-bot absolute left-[48%] top-[78%] flex items-start">
          <Cursor fill="#9C5A43" />
          <span className="ml-0.5 mt-3 rounded bg-[#9C5A43] px-1.5 text-[0.65rem] font-semibold text-white">Vega</span>
        </span>
      </div>
    </div>
  );
}
