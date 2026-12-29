import { at } from './parts';

export function PhoneDemo() {
  return (
    <div className="flex h-full items-end justify-center px-4 pt-6 sm:pt-10">
      <div className="flex h-full w-[264px] flex-col rounded-t-[2.75rem] border-x-[9px] border-t-[9px] border-graphite bg-white text-[13px] shadow-[0_30px_60px_-20px_rgba(30,30,36,0.45)] sm:w-[292px]">
        <div className="flex items-center justify-between px-5 pt-2.5 text-[11px] font-semibold tabular-nums">
          <span>4:12</span>
          <span className="h-4 w-16 rounded-full bg-graphite" />
          <span className="h-2.5 w-5 rounded-[3px] border border-graphite bg-graphite/70" />
        </div>
        <div className="mt-3 flex items-center gap-2.5 border-b border-line px-4 pb-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#55664C] font-bold text-white">A</span>
          <span className="font-semibold">Asha</span>
        </div>
        <ul className="space-y-2 px-4 pt-4">
          {['Opened WhatsApp', 'Found Asha', 'Typed the message'].map((step, i) => (
            <li key={step} className="d-pop flex items-center gap-2 text-graphite-muted" style={at(600 + i * 700)}>
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-graphite text-[10px] text-white">✓</span>
              {step}
            </li>
          ))}
        </ul>
        <p className="d-pop ml-auto mr-4 mt-4 max-w-[78%] rounded-2xl rounded-br-md bg-stage px-3.5 py-2.5" style={at(2700)}>
          I’m running late. See you soon.
          <span className="mt-1 block text-[11px] font-semibold text-graphite-muted">Not sent yet</span>
        </p>
        <div className="d-pop mt-auto rounded-t-3xl bg-graphite px-4 pb-6 pt-4 text-white" style={at(3300)}>
          <p className="font-semibold">Send this to Asha?</p>
          <div className="mt-3 flex gap-2 font-semibold">
            <span className="flex-1 rounded-full bg-white py-2 text-center text-graphite">Send</span>
            <span className="flex-1 rounded-full border border-white/40 py-2 text-center">Not yet</span>
          </div>
        </div>
      </div>
    </div>
  );
}
