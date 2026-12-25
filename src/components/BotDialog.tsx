import { useEffect, useRef, useState } from 'react';
import { TEAMS, type Bot } from '../data/botsData';
import { renderSrc } from '../sections/Team';

/** The "product page" for one bot. */
export function BotDialog({ bot, onClose }: { bot: Bot | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    setStatus('idle');
    if (bot && !dialog.open) dialog.showModal();
    if (!bot && dialog.open) dialog.close();
    document.body.style.overflow = bot ? 'hidden' : '';
  }, [bot]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(bot!.prompt);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  const team = TEAMS.find((item) => item.id === bot?.team)?.label ?? 'Leads every team';

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && ref.current?.close()}
      aria-labelledby="bot-name"
      className="m-auto max-h-[90svh] w-[min(58rem,calc(100%-2rem))] overflow-y-auto overscroll-contain rounded-xl bg-paper p-0 text-ink"
    >
      {bot && (
        <div className="grid md:grid-cols-2">
          <div className="flex items-center bg-stage">
            <img
              src={renderSrc(bot)}
              alt={`${bot.name}, the ${bot.role} bot`}
              width={640}
              height={640}
              className="mx-auto w-full max-w-xs md:max-w-none"
            />
          </div>
          <div className="p-6 sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 id="bot-name" className="display text-4xl" translate="no">
                  {bot.name}
                </h3>
                <p className="mt-2 font-semibold">{bot.role}</p>
                <p className="text-sm text-mute">{team}</p>
              </div>
              <button type="button" onClick={() => ref.current?.close()} className="button-line min-h-10 px-3">
                Close
              </button>
            </div>
            <p className="mt-6 text-mute">{bot.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills">
              {bot.skills.map((skill) => (
                <li key={skill} className="rounded border border-line px-2.5 py-1 text-sm">
                  {skill}
                </li>
              ))}
            </ul>
            <figure className="mt-7 border-t border-line pt-5">
              <figcaption className="text-sm font-semibold">Try asking</figcaption>
              <blockquote className="mt-2 text-lg">{bot.prompt}</blockquote>
            </figure>
            <button type="button" onClick={copy} className="button-solid mt-5 w-full">
              {status === 'copied' ? 'Prompt copied' : 'Copy prompt'}
            </button>
            <p role="status" className="mt-2 min-h-5 text-sm text-mute">
              {status === 'failed' && 'Your browser blocked copying. Select the prompt and copy it.'}
              {status === 'copied' && <span className="sr-only">Prompt copied</span>}
            </p>
          </div>
        </div>
      )}
    </dialog>
  );
}
