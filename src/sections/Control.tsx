import { useEffect, useState } from 'react';
import { useReducedMotion } from '../lib/motion';
import { useInView } from '../lib/useInView';

type Answer = 'waiting' | 'sent' | 'stopped';

const work = [
  'Checked your calendar for Tuesday’s demo.',
  'Found the 12 people who joined.',
  'Drafted a follow-up for each of them.',
];

const gate = [
  { name: 'A bot asks', text: 'Bots never touch your files or accounts directly.' },
  { name: 'The core checks', text: 'Your rules, budgets and hard limits.' },
  { name: 'You decide', text: 'Anything that matters waits for your answer.' },
  { name: 'It is recorded', text: 'Every action goes into the audit log.' },
];

/** A worked example of an approval. Nothing here calls a real service. */
export function Control() {
  const reduced = useReducedMotion();
  const { ref, seen } = useInView<HTMLDivElement>(0.35);
  const [shown, setShown] = useState(0);
  const [answer, setAnswer] = useState<Answer>('waiting');
  const last = work.length + 1; // the request, each step, then the question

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
              Nothing goes out without you
            </h2>
            <p className="mt-5 max-w-md text-lg text-white/70">
              VegaBots is for handing off work while staying in charge of what happens next. Try the example: the bot
              prepares everything, then waits.
            </p>
            <p className="mt-6 max-w-md text-white/70">
              Money and trading are always refused, and an emergency stop freezes every bot.
            </p>
          </div>

          <div ref={ref} className="min-h-[34rem] rounded-2xl bg-white p-5 text-graphite sm:min-h-[30rem] sm:p-8">
            {shown > 0 && (
              <p className="rise ml-auto w-fit max-w-[85%] rounded-2xl bg-stage px-4 py-3">
                Send a follow-up to everyone from Tuesday’s demo.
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
                  {answer === 'waiting' ? (
                    <>
                      <h3 className="font-display text-2xl uppercase">Send 12 emails?</h3>
                      <p className="mt-2 text-graphite-muted">They go from your address. You can’t unsend them.</p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <button type="button" onClick={() => setAnswer('sent')} className="button-solid">
                          Send 12 emails
                        </button>
                        <button type="button" onClick={() => setAnswer('stopped')} className="button-line">
                          Don’t send
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <h3 className="font-display text-2xl uppercase">
                        {answer === 'sent' ? '12 emails sent' : 'Nothing was sent'}
                      </h3>
                      <p className="mt-2 text-graphite-muted">
                        {answer === 'sent'
                          ? 'Your approval is in the audit log with the time and the recipients.'
                          : 'The drafts are saved. Your refusal is in the audit log.'}
                      </p>
                      <button type="button" onClick={() => setAnswer('waiting')} className="button-line mt-5">
                        Reset example
                      </button>
                    </>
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
