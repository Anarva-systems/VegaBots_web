import { ComputerDemo } from '../components/demos/ComputerDemo';
import { NotchDemo } from '../components/demos/NotchDemo';
import { PhoneDemo } from '../components/demos/PhoneDemo';
import { Stage } from '../components/demos/Stage';
import { StyleDemo } from '../components/demos/StyleDemo';
import { VoiceDemo } from '../components/demos/VoiceDemo';

const features = [
  {
    title: 'A Notch on your desktop',
    text: 'Bring VegaBots up while you work and give it a short instruction, without opening another chat app or leaving the one you are in.',
    label: 'A panel drops from the top of the screen, takes a request for this week’s update and prepares a draft.',
    Demo: NotchDemo,
  },
  {
    title: 'Writing that sounds like you',
    text: 'With your permission, VegaBots is designed to learn from messages you have already sent in the apps you pick: how you greet people, how direct you are, bullets or paragraphs. It does not record your keystrokes.',
    label: 'VegaBots notes your greeting, directness and bullet style, then drafts a follow-up that way.',
    Demo: StyleDemo,
  },
  {
    title: 'Just say “Hey Vega”',
    text: 'Start a request by voice instead of clicking. The wake word is designed to run on your device and is off until you turn it on.',
    label: 'Saying Hey Vega, then asking for a follow-up, produces a draft that is not sent.',
    Demo: VoiceDemo,
  },
  {
    title: 'It works while you do',
    text: 'VegaBots is designed to work in a separate workspace, not the window you are using. Carry on with your own task while it prepares your update.',
    label: 'You carry on with your own work while Vega writes your update in a separate workspace.',
    Demo: ComputerDemo,
  },
  {
    title: 'On your phone too',
    text: 'Designed to open apps, tap and type on Android, and to ask before anything is sent. Payment and password screens stay with you.',
    label: 'On a phone, Vega opens WhatsApp, finds Asha, types a message and asks before sending it.',
    Demo: PhoneDemo,
  },
];

const more = [
  { title: 'Chat and specialists', text: 'Longer jobs live in the main chat, where a lead called Captain is designed to hand parts to specialist bots.' },
  { title: 'Approvals and emergency stop', text: 'Drafting and sending are separate steps. Activity history, budgets and a stop button keep you in charge.' },
  { title: 'Routines', text: 'Designed for jobs like a weekly update drafted every Friday and held for your review, never sent by itself.' },
];

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="wrap py-20 sm:py-28">
      <div className="max-w-2xl">
        <h2 id="features-title" className="title">
          Made for everyday work
        </h2>
        <p className="mt-5 text-lg text-graphite-muted">
          Messages, updates, follow-ups and the small jobs in between. VegaBots is a pre-launch prototype, so this is
          what it is being built to do.
        </p>
      </div>

      {features.map(({ title, text, label, Demo }, i) => (
        <article
          key={title}
          className={`mt-16 grid items-center gap-8 lg:mt-24 lg:gap-16 ${
            i % 2 ? 'lg:grid-cols-[7fr_5fr]' : 'lg:grid-cols-[5fr_7fr]'
          }`}
        >
          <div className={i % 2 ? 'lg:order-last' : ''}>
            <h3 className="font-display text-3xl uppercase leading-tight sm:text-4xl">{title}</h3>
            <p className="mt-4 max-w-md text-lg text-graphite-muted">{text}</p>
          </div>
          <Stage label={label}>
            <Demo />
          </Stage>
        </article>
      ))}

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
