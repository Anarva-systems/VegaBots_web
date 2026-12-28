import { PhoneDemo } from '../components/demos/PhoneDemo';
import { Stage } from '../components/demos/Stage';

const more = [
  { title: 'Chat and specialists', text: 'Longer jobs live in the main chat, where a lead called Captain is designed to hand parts to specialist bots.' },
  { title: 'Approvals and history', text: 'Activity history and budgets show what your bots did and keep spending in bounds.' },
  { title: 'Routines', text: 'Designed for jobs like a weekly update drafted every Friday and held for your review, never sent by itself.' },
];

export function Features() {
  return (
    <section id="phone" aria-labelledby="phone-title" className="wrap py-20 sm:py-28">
      <div className="grid items-center gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 id="phone-title" className="title">
            On your phone too
          </h2>
          <p className="mt-5 max-w-md text-lg text-graphite-muted">
            Designed to open apps, tap and type on Android, and to ask before anything is sent. Payment and password
            screens stay with you.
          </p>
        </div>
        <Stage label="On a phone, Vega opens WhatsApp, finds Asha, types a message and asks before sending it.">
          <PhoneDemo />
        </Stage>
      </div>

      <ul className="mt-20 grid gap-x-8 gap-y-8 sm:grid-cols-3">
        {more.map((item) => (
          <li key={item.title} className="border-t-2 border-graphite pt-4">
            <h3 className="text-lg font-bold">{item.title}</h3>
            <p className="mt-2 text-graphite-muted">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
