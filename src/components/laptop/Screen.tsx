import { useEffect, useState, type ReactNode } from 'react';
import { at, Cursor } from '../demos/parts';
import { Desktop } from './Desktop';

export const STEP_COUNT = 6;

function Window({ title, className, children }: { title: string; className: string; children: ReactNode }) {
  return (
    <div className={`absolute rounded-xl border border-graphite/10 bg-white transition-all duration-500 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="h-2.5 w-2.5 rounded-full bg-line" />
        ))}
        <span className="ml-2 text-[13px] font-semibold">{title}</span>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

function Lines({ widths }: { widths: number[] }) {
  return (
    <div className="space-y-3">
      {widths.map((width, i) => (
        <span key={i} className="block h-2.5 rounded-full bg-line" style={{ width: `${width}%` }} />
      ))}
    </div>
  );
}

const pillText = ['Vega', 'Listening', 'Working', 'Draft ready', 'Needs your OK', 'Running'];
const panelSize = [
  { width: 210, height: 0 },
  { width: 440, height: 164 },
  { width: 250, height: 0 },
  { width: 440, height: 252 },
  { width: 440, height: 190 },
  { width: 440, height: 190 },
];

/** What the laptop shows at each step of the story. */
export function Screen({ step, compact }: { step: number; compact: boolean }) {
  const [answer, setAnswer] = useState<'sent' | 'kept'>();
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    if (step < 4) setAnswer(undefined);
    if (step < 5) setStopped(false);
  }, [step]);

  const open = panelSize[step].height > 0;
  const working = step === 2;
  const status = step === 5 && stopped ? 'Stopped' : step === 4 && answer ? 'Done' : pillText[step];

  return (
    <div className="relative h-full w-full text-[15px] text-graphite">
      <Window
        title="Your report"
        className={compact ? 'left-[180px] top-[80px] w-[440px]' : 'left-[32px] top-[78px] w-[390px]'}
      >
        <p className="mb-4 text-lg font-bold">Monthly report</p>
        <Lines widths={[94, 78, 88, 62, 90, 70, 84, 56]} />
        {working && (
          <span key="typing" className="d-type mt-3 block h-2.5 w-3/4 rounded-full bg-graphite/40" />
        )}
      </Window>
      <Cursor
        fill="#1E1E24"
        className={`absolute !h-6 !w-5 transition-all duration-1000 ${working ? 'left-[330px] top-[342px]' : 'left-[250px] top-[270px]'}`}
      />

      <Window
        title="Vega’s workspace"
        className={`${compact ? 'left-[210px] top-[200px] w-[380px]' : 'left-[438px] top-[170px] w-[330px]'} ${
          working ? 'opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
        }`}
      >
        <ul key={String(working)} className="space-y-3 pb-1">
          {['Opened your notes', 'Picked out what changed', 'Writing the update'].map((line, i) => (
            <li key={line} className="d-pop flex items-center gap-2.5" style={at(250 + i * 600)}>
              <span className="h-2 w-2 rounded-full bg-[#9C5A43]" />
              {line}
            </li>
          ))}
        </ul>
      </Window>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2.5 rounded-2xl bg-white/70 p-2.5">
        {['#46586B', '#9C5A43', '#55664C', '#B0925C', '#1E1E24'].map((colour) => (
          <span key={colour} className="h-9 w-9 rounded-[10px]" style={{ backgroundColor: colour }} />
        ))}
      </div>

      <div aria-hidden className={`absolute inset-0 transition-opacity duration-500 ${step === 0 ? '' : 'opacity-0'}`}>
        <Desktop compact={compact} />
      </div>

      {/* The curves where the idle Notch meets the edge of the screen. */}
      {step === 0 &&
        ['left-[283px]', 'left-[505px] -scale-x-100'].map((side) => (
          <svg key={side} aria-hidden viewBox="0 0 12 12" className={`absolute top-0 h-3 w-3 fill-graphite ${side}`}>
            <path d="M0 0h12v12C12 5 7 0 0 0z" />
          </svg>
        ))}

      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 overflow-hidden rounded-b-[26px] bg-graphite text-white transition-all duration-500 ease-out"
        style={{ width: panelSize[step].width }}
      >
        <div className={`flex items-center gap-2.5 px-4 transition-all ${step === 0 ? 'h-9 text-[13.5px]' : 'h-11'}`}>
          <img
            src={step === 0 ? '/vega_logo.png' : '/renders/team/ink.webp'}
            alt=""
            className={step === 0 ? 'h-7 w-7 object-contain mix-blend-screen invert' : 'h-8 w-8 rounded-full bg-white object-cover'}
          />
          <span className="font-semibold">{status}</span>
          {step === 0 && (
            <span className="ml-auto flex items-center gap-[3px]" aria-hidden>
              {[6, 11, 8].map((height) => (
                <span key={height} className="w-[3px] rounded-full bg-white/70" style={{ height }} />
              ))}
            </span>
          )}
          {working && (
            <span className="ml-auto flex gap-1">
              {[0, 1, 2].map((i) => (
                <span key={i} className="d-wave h-3 w-1 rounded-full bg-white" style={at(i * 120)} />
              ))}
            </span>
          )}
        </div>
        <div className="transition-all duration-500" style={{ height: panelSize[step].height }}>
          {open && (
            <div key={step} className="d-pop px-5 pb-5 pt-1" style={at(200)}>
              {step === 1 && (
                <>
                  <div className="flex h-10 items-center justify-center gap-1.5">
                    {[14, 26, 18, 34, 22, 38, 24, 30, 16, 28, 12].map((height, i) => (
                      <span key={i} className="d-wave w-1.5 rounded-full bg-white" style={{ height, ...at(i * 70) }} />
                    ))}
                  </div>
                  <p className="d-type mt-4 rounded-2xl bg-white/10 px-4 py-2.5" style={at(500)}>
                    Draft Friday’s update from my notes.
                  </p>
                  <p className="d-type mt-2 px-4" style={at(1300)}>
                    Don’t send it.
                  </p>
                </>
              )}
              {step === 3 && (
                <>
                  <div className="rounded-2xl bg-white p-4 text-graphite">
                    <p>Hi Priya,</p>
                    <p className="mt-2">• The report is ready for your review</p>
                    <p>• I still need last month’s numbers</p>
                    <p className="mt-2">Thanks</p>
                  </div>
                  <p className="mt-3 text-[13px] text-white/75">Written from messages you chose to share:</p>
                  <ul className="mt-2 flex flex-wrap gap-2 text-[13px] font-semibold">
                    {['Your greeting', 'Short bullets', 'Gets to the point'].map((trait, i) => (
                      <li key={trait} className="d-pop rounded-full border border-white/30 px-3 py-1" style={at(600 + i * 250)}>
                        {trait}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {step === 4 && (
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-lg font-semibold">Send this to Priya?</p>
                  <p className="mt-1 text-white/75">“The report is ready for your review…”</p>
                  <div className="mt-4 flex gap-2.5 font-semibold">
                    <button
                      type="button"
                      onClick={() => setAnswer('sent')}
                      aria-pressed={answer === 'sent'}
                      className="h-11 flex-1 rounded-full bg-white text-graphite"
                    >
                      Send
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnswer('kept')}
                      aria-pressed={answer === 'kept'}
                      className="h-11 flex-1 rounded-full border border-white/40"
                    >
                      Keep as draft
                    </button>
                  </div>
                  <p role="status" className="mt-3 min-h-6 text-[13px] text-white/75">
                    {answer === 'sent' && 'Sent in this example. You pressed the button.'}
                    {answer === 'kept' && 'Saved as a draft. Nothing was sent.'}
                  </p>
                </div>
              )}
              {step === 5 && (
                <>
                  <ul className="space-y-2">
                    {['Friday update', 'Follow-up reminder'].map((job) => (
                      <li key={job} className="flex justify-between rounded-xl bg-white/10 px-4 py-2.5">
                        {job}
                        <span className="text-white/75">{stopped ? 'Stopped' : 'Running'}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => setStopped((value) => !value)}
                    className="mt-4 h-12 w-full rounded-full bg-white font-bold text-graphite"
                  >
                    {stopped ? 'Resume' : 'Stop everything'}
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
