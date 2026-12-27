import { useEffect, useState } from 'react';
import { useReducedMotion } from '../lib/motion';
import { useInView } from '../lib/useInView';

type Answer = 'waiting' | 'sent' | 'kept';

const work = ['Read your notes.', 'Wrote the update the way you write.'];

const gate = [
  { name: 'You ask', text: 'From the Notch, the chat or by voice.' },
  { name: 'It drafts', text: 'Preparing work is separate from sending it.' },
  { name: 'You check', text: 'Fix the facts and edit the words.' },
  { name: 'You decide', text: 'Nothing goes out without your approval.' },
];

/** A worked example of a draft and its approval. Nothing here calls a real service. */
export function Control() {
  const reduced = useReducedMotion();
  const { ref, seen } = useInView<HTMLDivElement>(0.35);
  const [shown, setShown] = useState(0);
  const [answer, setAnswer] = useState<Answer>('waiting');
  const last = work.length + 1; // the request, each step, then the draft

  useEffect(() => {
    if (!seen || shown > last) return;
    if (reduced) {
      setShown(last + 1);
      return;
    }
    const timer = window.setTimeout(() => setShown((n) => n + 1), shown === 0 ? 150 : 900);
    return () => window.clearTimeout(timer);
  }, [seen, shown, reduced, last]);

  return (
    <section id="why" aria-labelledby="why-title" className="bg-graphite text-white">
      <div className="wrap py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <h2 id="why-title" className="title">
              Friday’s update, your call
            </h2>
            <p className="mt-5 max-w-md text-lg text-white/70">
              Ask for the draft and carry on with your work. When you come back it is waiting for you to check, edit and
              decide. Try the example.
            </p>
          </div>

          <div ref={ref} className="min-h-[40rem] rounded-2xl bg-white p-5 text-graphite sm:min-h-[34rem] sm:p-8">
            {shown > 0 && (
              <p className="rise ml-auto w-fit max-w-[90%] rounded-2xl bg-stage px-4 py-3">
                Hey Vega, draft Friday’s update from these notes. Say the report is ready for review and I still need
                last month’s numbers. Don’t send it.
              </p>
            )}
            <ol className="mt-6 space-y-3">
              {work.slice(0, Math.max(0, shown - 1)).map((item) => (
                <li key={item} className="rise flex gap-3">
                  <span className="w-14 shrink-0 font-semibold" translate="no">
                    Vega
                  </span>
                  <span className="text-graphite-muted">{item}</span>
                </li>
              ))}
            </ol>

            <div aria-live="polite">
              {shown > last && (
                <div className="rise mt-6 rounded-xl border-2 border-graphite p-5">
                  <h3 className="font-display text-2xl uppercase">Draft, not sent</h3>
                  <p className="mt-3">Hi Priya,</p>
                  <p className="mt-2">
                    The report is ready for your review. I still need last month’s numbers to finish it.
                  </p>
                  <p className="mt-2">Thanks</p>
                  {answer === 'waiting' ? (
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button type="button" onClick={() => setAnswer('sent')} className="button-solid">
                        Approve and send
                      </button>
                      <button type="button" onClick={() => setAnswer('kept')} className="button-line">
                        Keep as draft
                      </button>
                    </div>
                  ) : (
                    <div className="mt-5 border-t border-line pt-4">
                      <p className="font-semibold">
                        {answer === 'sent' ? 'Sent after your approval.' : 'Saved as a draft. Nothing was sent.'}
                      </p>
                      <button type="button" onClick={() => setAnswer('waiting')} className="button-line mt-4">
                        Reset example
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <ol className="mt-16 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {gate.map((step, i) => (
            <li key={step.name} className="border-t border-white/30 pt-4">
              <p className="font-display text-xl uppercase">
                {i + 1}. {step.name}
              </p>
              <p className="mt-2 text-white/70">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
