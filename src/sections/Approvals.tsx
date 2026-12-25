import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../lib/motion';

type Answer = 'waiting' | 'sent' | 'stopped';

const work = [
  { who: 'Vega', did: 'Split the job and gave it to Regulus.' },
  { who: 'Regulus', did: 'Found the 12 people who joined on Tuesday.' },
  { who: 'Regulus', did: 'Drafted a follow-up for each of them.' },
];

/** A worked example of an approval. Nothing here calls a real service. */
export function Approvals() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [shown, setShown] = useState(0);
  const [answer, setAnswer] = useState<Answer>('waiting');
  const last = work.length + 1; // the request, each step, then the question

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setSeen(true),
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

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
    <section id="approvals" aria-labelledby="approvals-title" className="bg-ink text-paper">
      <div className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div>
          <h2 id="approvals-title" className="display text-4xl sm:text-6xl">
            Nothing goes out without you
          </h2>
          <p className="mt-5 max-w-md text-lg text-paper/70">
            Watch an example task. The bots do the preparation, then stop and wait for your answer. Try either
            button.
          </p>
        </div>

        <div ref={ref} className="min-h-[34rem] rounded-xl bg-paper p-5 text-ink sm:min-h-[31rem] sm:p-8">
          {shown > 0 && (
            <p className="step-in ml-auto w-fit max-w-[85%] rounded-lg bg-stage px-4 py-3">
              Send a follow-up to everyone from Tuesday’s demo.
            </p>
          )}
          <ol className="mt-6 space-y-3">
            {work.slice(0, Math.max(0, shown - 1)).map((item) => (
              <li key={item.did} className="step-in flex gap-3">
                <span className="w-20 shrink-0 font-semibold" translate="no">
                  {item.who}
                </span>
                <span className="text-mute">{item.did}</span>
              </li>
            ))}
          </ol>

          <div aria-live="polite">
            {shown > last && (
              <div className="step-in mt-6 rounded-lg border-2 border-ink p-5">
                {answer === 'waiting' && (
                  <>
                    <h3 className="display text-2xl">Send 12 emails?</h3>
                    <p className="mt-2 text-mute">They go from your address. You can’t unsend them.</p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button type="button" onClick={() => setAnswer('sent')} className="button-solid">
                        Send 12 emails
                      </button>
                      <button type="button" onClick={() => setAnswer('stopped')} className="button-line">
                        Don’t send
                      </button>
                    </div>
                  </>
                )}
                {answer !== 'waiting' && (
                  <>
                    <h3 className="display text-2xl">
                      {answer === 'sent' ? '12 emails sent' : 'Nothing was sent'}
                    </h3>
                    <p className="mt-2 text-mute">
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
    </section>
  );
}
