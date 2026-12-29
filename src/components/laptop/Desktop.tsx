import { dockIcons } from './icons';

const done = ['Collected the team’s receipts', 'Updated next month’s schedule', 'Answered Monday’s open questions'];

function Today() {
  return (
    <div className="absolute right-[34px] top-[58px] h-[142px] w-[196px] rounded-2xl border border-white/40 bg-white/65 p-3.5 shadow-[0_14px_34px_-12px_rgba(20,14,10,0.45)] backdrop-blur-xl">
      <p className="text-[12px] font-bold">Today</p>
      <ul className="mt-2 space-y-2 text-[12px]">
        {[
          ['#9C5A43', 'Send weekly report', '5:00 PM'],
          ['#46586B', 'Call with Priya', '5:30 PM'],
        ].map(([colour, title, time]) => (
          <li key={title} className="flex gap-2">
            <span className="w-[3px] rounded-full" style={{ backgroundColor: colour }} />
            <span>
              <span className="block font-semibold leading-tight">{title}</span>
              <span className="text-graphite-muted">{time}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Budget() {
  return (
    <div className="absolute right-[34px] top-[214px] h-[172px] w-[196px] rounded-2xl border border-white/40 bg-white/65 p-3.5 text-[12px] shadow-[0_14px_34px_-12px_rgba(20,14,10,0.45)] backdrop-blur-xl">
      <p className="font-bold">Budget spent</p>
      {[
        ['Supplies', '₹9,400 of ₹12,000', 'w-[78%]', 'bg-[#55664C]'],
        ['Travel', '₹250 over ₹8,000', 'w-full', 'bg-[#9C5A43]'],
      ].map(([name, amount, width, colour]) => (
        <div key={name} className="mt-2.5">
          <p className="font-semibold leading-tight">{name}</p>
          <p className="tabular-nums text-graphite-muted">{amount}</p>
          <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-graphite/10">
            <span className={`block h-full rounded-full ${width} ${colour}`} />
          </span>
        </div>
      ))}
    </div>
  );
}

function MenuBar({ compact }: { compact: boolean }) {
  return (
    <div
      className={`absolute top-0 flex h-7 items-center justify-between border-b border-white/30 bg-white/60 text-[12px] backdrop-blur-xl ${
        compact ? 'left-[165px] right-[165px] px-2.5' : 'inset-x-0 px-4'
      }`}
    >
      <div className="flex gap-4">
        <span className="font-bold">Writer</span>
        {!compact && ['File', 'Edit', 'View', 'Insert', 'Format'].map((item) => <span key={item}>{item}</span>)}
      </div>
      <div className="flex items-center gap-3">
        {!compact && (
          <>
            <svg viewBox="0 0 16 12" className="h-3 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M1.5 4.2a9.5 9.5 0 0 1 13 0M4 7a6 6 0 0 1 8 0M6.6 9.6a2.4 2.4 0 0 1 2.8 0" />
            </svg>
            <svg viewBox="0 0 24 12" className="h-3 w-6">
              <rect x="0.7" y="0.7" width="20" height="10.6" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <rect x="2.6" y="2.6" width="13" height="6.8" rx="1.5" fill="currentColor" />
              <path d="M22.4 4v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </>
        )}
        <span className="tabular-nums">Fri 4:12 PM</span>
      </div>
    </div>
  );
}

function Report({ compact, working }: { compact: boolean; working: boolean }) {
  return (
    <div
      className={`absolute overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_rgba(20,14,10,0.1),0_2px_4px_rgba(20,14,10,0.16),0_12px_24px_rgba(20,14,10,0.2),0_36px_64px_-14px_rgba(20,14,10,0.5)] ${
        compact ? 'left-[182px] top-[60px] w-[436px]' : 'left-[64px] top-[58px] w-[476px]'
      }`}
    >
      <div className="relative flex h-9 items-center border-b border-line bg-[#F6F5F1] px-3">
        <span className="flex gap-1.5">
          {['#C4705A', '#C9A766', '#7C9170'].map((colour) => (
            <span key={colour} className="h-3 w-3 rounded-full" style={{ backgroundColor: colour }} />
          ))}
        </span>
        <span className="absolute inset-x-0 text-center text-[12.5px] font-semibold">Friday report</span>
      </div>
      <div className="flex h-8 items-center gap-3 border-b border-line px-4 text-[12px] text-graphite-muted">
        <span className="rounded border border-line px-2 py-0.5">Body text</span>
        <span className="font-bold">B</span>
        <span className="italic">I</span>
        <span className="underline">U</span>
        <span className="h-4 w-px bg-line" />
        <span>• List</span>
        <span className="ml-auto">Saved</span>
      </div>
      <div className={`text-[13px] leading-[1.55] ${compact ? 'px-6 pb-5 pt-4' : 'px-9 pb-5 pt-4'}`}>
        <p className="text-[21px] font-bold leading-tight tracking-tight">Weekly report</p>
        <p className="mt-0.5 text-[12px] text-graphite-muted">Friday, for Priya</p>
        <p className="mt-3">The budget summary is finished and ready for your review.</p>
        <p className="mt-3 font-semibold">Done this week</p>
        <ul className="list-disc pl-5">
          {done.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-3 font-semibold">Still needed</p>
        <p>
          Last month’s numbers
          {!working && <span className="ml-px inline-block h-[15px] w-[1.5px] translate-y-[3px] bg-graphite" />}
        </p>
        {working && <p className="d-type w-fit border-r-[1.5px] border-graphite pr-px">Ask Priya for them on Monday</p>}
      </div>
    </div>
  );
}

/** The desktop behind the Notch: wallpaper, menu bar, an open report and a dock. */
export function Desktop({ compact, working }: { compact: boolean; working: boolean }) {
  return (
    <div className="absolute inset-0">
      <img src="/renders/wallpaper.webp" alt="" className="absolute inset-0 h-full w-full object-cover brightness-[1.2] contrast-[0.88] saturate-[1.12]" />
      <MenuBar compact={compact} />
      <Report compact={compact} working={working} />
      {!compact && (
        <div className={`transition-opacity duration-500 ${working ? 'opacity-0' : ''}`}>
          <Today />
          <Budget />
        </div>
      )}
      <ul className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-[18px] border border-white/35 bg-white/30 p-1.5 shadow-[0_10px_30px_-8px_rgba(20,14,10,0.45)] backdrop-blur-xl">
        {dockIcons.map(({ name, icon }) => (
          <li key={name} className={compact ? 'h-9 w-9' : 'h-10 w-10'}>
            {icon}
          </li>
        ))}
      </ul>
    </div>
  );
}
