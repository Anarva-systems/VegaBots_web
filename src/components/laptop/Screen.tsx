import { useEffect, useState } from 'react';
import { at, Cursor } from '../demos/parts';
import { Desktop } from './Desktop';

export const STEP_COUNT = 6;

const STAGE_MIDDLE = 400;

const pillText = ['Vega', 'Listening', 'Working', 'Draft ready', 'Needs your OK', 'Running'];
const panelSize = [
  { width: 210, height: 0 },
  { width: 440, height: 164 },
  { width: 250, height: 0 },
  { width: 440, height: 252 },
  { width: 440, height: 190 },
  { width: 440, height: 190 },
];

/** Where the person's own pointer rests at each step. */
const pointerAt = [
  [462, 44],
  [556, 400],
  [400, 372],
  [556, 400],
  [330, 165],
  [500, 218],
];
/** On small screens the workspace window sits low, so the pointer works higher up. */
const COMPACT_TYPING = [236, 250];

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
  const pointer = working && compact ? COMPACT_TYPING : pointerAt[step];
  const status = step === 5 && stopped ? 'Stopped' : step === 4 && answer ? 'Done' : pillText[step];

  return (
    <div className="relative h-full w-full text-[15px] text-graphite">
      <Desktop compact={compact} working={working} />

      {/* Quiets the desktop while the Notch is asking for attention. */}
      <div aria-hidden className={`absolute inset-0 bg-graphite transition-opacity duration-500 ${open ? 'opacity-[0.14]' : 'opacity-0'}`} />

      <div
        className={`absolute rounded-xl bg-white shadow-[0_0_0_1px_rgba(20,14,10,0.1),0_24px_48px_-12px_rgba(20,14,10,0.5)] transition-all duration-500 ${
          compact ? 'left-[290px] top-[200px] w-[300px]' : 'left-[552px] top-[96px] w-[224px]'
        } ${working ? 'opacity-100' : 'pointer-events-none translate-y-6 opacity-0'}`}
      >
        <p className="border-b border-line px-4 py-2 text-[12.5px] font-semibold">Vega’s workspace</p>
        <ul key={String(working)} className="space-y-3 p-4 text-[13px]">
          {['Opened your notes', 'Picked out what changed', 'Writing the update'].map((line, i) => (
            <li key={line} className="d-pop flex items-center gap-2.5" style={at(250 + i * 600)}>
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#9C5A43]" />
              {line}
            </li>
          ))}
        </ul>
      </div>

      {/* The curves where the closed Notch meets the edge of the screen. */}
      {!open &&
        [-1, 1].map((side) => (
          <svg
            key={side}
            aria-hidden
            viewBox="0 0 12 12"
            className={`absolute top-0 h-3 w-3 fill-graphite ${side > 0 ? '-scale-x-100' : ''}`}
            style={{ left: STAGE_MIDDLE + side * (panelSize[step].width / 2 + 6) - 6 }}
          >
            <path d="M0 0h12v12C12 5 7 0 0 0z" />
          </svg>
        ))}

      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 overflow-hidden rounded-b-[26px] bg-graphite text-white transition-all duration-500 ease-out"
        style={{ width: panelSize[step].width }}
      >
        <div className={`flex items-center gap-2.5 px-4 transition-all ${open ? 'h-11' : 'h-9 text-[13.5px]'}`}>
          <img src="/vega_logo.png" alt="" className="h-7 w-7 object-contain mix-blend-screen invert" />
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

      <Cursor
        fill="#1E1E24"
        className="absolute !h-6 !w-5 transition-all duration-700"
        style={{ left: pointer[0], top: pointer[1] }}
      />
    </div>
  );
}
