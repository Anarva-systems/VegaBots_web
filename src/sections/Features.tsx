import { PhoneDemo } from '../components/demos/PhoneDemo';
import { Stage } from '../components/demos/Stage';

const handOff = [
  { name: 'Horizon', tone: 'slate-2', job: 'Watching your sources' },
  { name: 'PriceWatch', tone: 'slate-3', job: 'Checking published prices' },
];

const history = [
  { what: 'Friday update drafted', state: 'Waiting for you' },
  { what: 'Message to Priya', state: 'Kept as draft' },
  { what: 'Travel budget', state: '₹250 over' },
];

const card = 'flex flex-col rounded-3xl p-6 sm:p-8';
const name = 'font-display text-2xl uppercase leading-tight sm:text-3xl';

export function Features() {
  return (
    <section id="phone" aria-labelledby="phone-title" className="wrap py-20 sm:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <div>
          <h2 id="phone-title" className="title">
            On your phone too
          </h2>
          <p className="mt-6 max-w-md text-lg text-graphite-muted sm:text-xl">
            Designed to open apps, tap and type on Android, and to ask before anything is sent.
          </p>
          <p className="mt-6 max-w-md border-l-4 border-graphite pl-4 text-lg font-semibold">
            Payment and password screens stay with you.
          </p>
        </div>
        <Stage label="On a phone, Vega opens WhatsApp, finds Asha, types a message and asks before sending it.">
          <PhoneDemo />
        </Stage>
      </div>

      <h2 className="title mt-28 sm:mt-36">For longer jobs</h2>
      <div className="mt-10 grid gap-4 lg:grid-cols-[7fr_5fr]">
        <article className={`${card} bg-stage lg:row-span-2`}>
          <h3 className={name}>Chat and specialists</h3>
          <p className="mt-3 max-w-md text-graphite-muted">
            Longer jobs live in the main chat, where a lead called Captain is designed to hand parts to specialist bots.
          </p>
          <div className="mt-8 flex flex-1 flex-col justify-center">
            <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-graphite px-4 py-3 text-white">
              What changed in our market this week?
            </p>
            <div className="mt-4 flex items-end gap-3">
              <img src="/renders/team/slate-1.webp" alt="" width={640} height={640} loading="lazy" className="h-16 w-16 shrink-0 sm:h-24 sm:w-24" />
              <p className="rounded-2xl rounded-bl-md bg-white px-4 py-3">
                <span className="block text-sm font-bold">Captain</span>I’ve split this between two specialists.
              </p>
            </div>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {handOff.map((bot) => (
                <li key={bot.name} className="flex items-center gap-3 rounded-2xl bg-white p-3">
                  <img src={`/renders/team/${bot.tone}.webp`} alt="" width={640} height={640} loading="lazy" className="h-12 w-12 shrink-0" />
                  <span className="min-w-0">
                    <span className="block text-sm font-bold" translate="no">
                      {bot.name}
                    </span>
                    <span className="block text-sm text-graphite-muted">{bot.job}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <article className={`${card} bg-graphite text-white`}>
          <h3 className={name}>Approvals and history</h3>
          <p className="mt-3 text-white/75">Activity history and budgets show what your bots did and keep spending in bounds.</p>
          <ul className="mt-6 text-sm">
            {history.map((row) => (
              <li key={row.what} className="flex justify-between gap-3 border-t border-white/15 py-3">
                <span>{row.what}</span>
                <span className="text-right font-semibold">{row.state}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className={`${card} border border-graphite/20`}>
          <h3 className={name}>Routines</h3>
          <p className="mt-3 text-graphite-muted">
            Designed for jobs like a weekly update drafted every Friday and held for your review, never sent by itself.
          </p>
          <ol className="mt-6 grid grid-cols-5 gap-1.5 text-center text-sm font-semibold" aria-label="Runs every Friday">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day) => (
              <li
                key={day}
                aria-hidden="true"
                className={`rounded-xl py-3 ${day === 'Fri' ? 'bg-graphite text-white' : 'bg-stage text-graphite-muted'}`}
              >
                {day}
              </li>
            ))}
          </ol>
        </article>
      </div>
    </section>
  );
}
