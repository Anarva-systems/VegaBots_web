import { at } from './parts';

export function PhoneDemo() {
  return (
    <div className="flex h-full items-end justify-center px-4 pt-5">
      <div className="flex h-full w-60 flex-col rounded-t-[2rem] border-x-[6px] border-t-[6px] border-graphite bg-white px-3 pt-3 text-xs sm:w-64">
        <span className="mx-auto h-1.5 w-16 rounded-full bg-graphite" />
        <p className="d-pop ml-auto mt-4 w-fit rounded-2xl bg-stage px-3 py-2" style={at(200)}>
          Tell Asha I’m running late
        </p>
        <ul className="mt-4 space-y-2.5">
          {['Opened WhatsApp', 'Found Asha', 'Typed the message'].map((step, i) => (
            <li key={step} className="d-pop flex items-center gap-2" style={at(900 + i * 700)}>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-graphite text-white">✓</span>
              {step}
            </li>
          ))}
        </ul>
        <div className="d-pop mt-4 rounded-xl border-2 border-graphite p-3" style={at(3200)}>
          <p className="font-display text-lg uppercase">Send it?</p>
          <div className="mt-2 flex gap-2 font-semibold">
            <span className="rounded-full bg-graphite px-4 py-1.5 text-white">Send</span>
            <span className="rounded-full border border-graphite/30 px-4 py-1.5">Not yet</span>
          </div>
        </div>
      </div>
    </div>
  );
}
