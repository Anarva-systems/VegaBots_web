import { useEffect, useRef, useState } from 'react';
import { Laptop } from '../components/laptop/Laptop';
import { Screen, STEP_COUNT } from '../components/laptop/Screen';
import { useReducedMotion } from '../lib/motion';

const steps = [
  {
    title: 'It waits at the top of your screen',
    text: 'The Vega Notch is a small pill above your work. Open it when you need it, without going to another chat app.',
  },
  {
    title: 'Say what you need',
    text: 'Hold your shortcut and talk, or say “Hey Vega”. The wake word is designed to run on your device and is off until you turn it on.',
  },
  {
    title: 'You carry on working',
    text: 'VegaBots is designed to do the task in a separate workspace, so your own window and cursor stay yours.',
  },
  {
    title: 'It comes back sounding like you',
    text: 'With your permission, it is designed to learn from messages you have sent in the apps you pick. It does not record your keystrokes.',
  },
  {
    title: 'You decide what gets sent',
    text: 'Drafting and sending are separate steps. Try the two buttons on the screen.',
  },
  {
    title: 'One button stops everything',
    text: 'Emergency stop halts what your bots are doing until you resume.',
  },
];

// Wider than the other sections, so the laptop can be large.
const wide = 'mx-auto w-full max-w-[1500px] px-5 sm:px-10 lg:px-16';

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function Story() {
  const track = useRef<HTMLDivElement>(null);
  const lid = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = track.current?.getBoundingClientRect();
      if (!rect) return;
      const opened = reduced ? 1 : clamp((window.innerHeight - rect.top) / window.innerHeight);
      if (lid.current) lid.current.style.transform = `rotateX(${(opened - 1) * 75}deg)`;
      const progress = clamp(-rect.top / (rect.height - window.innerHeight));
      setStep(Math.min(STEP_COUNT - 1, Math.floor(progress * STEP_COUNT)));
    };
    const request = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, [reduced]);

  const goTo = (index: number) => {
    const node = track.current;
    if (!node) return;
    const distance = node.offsetHeight - window.innerHeight;
    const top = node.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((index + 0.5) / STEP_COUNT) * distance });
  };

  return (
    <section id="features" aria-labelledby="story-title" className="pt-20 sm:pt-28">
      <div className={wide}>
        <h2 id="story-title" className="title max-w-3xl">
          Watch one task, start to finish
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-graphite-muted">
          VegaBots is a pre-launch prototype. This is how a Friday update is being built to work. Scroll to run it.
        </p>
      </div>

      <div ref={track} style={{ height: `${STEP_COUNT * 75 + 100}vh` }}>
        <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden pt-16">
          <div className={`${wide} grid items-center gap-6 short:grid-cols-[2fr_3fr] lg:grid-cols-[280px_1fr] lg:gap-8`}>
            <div className="order-last short:order-none lg:order-none">
              <ol className="grid">
                {steps.map((item, i) => (
                  <li
                    key={item.title}
                    className={`col-start-1 row-start-1 transition-all duration-500 ${
                      i === step ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
                    }`}
                  >
                    <h3 className="font-display text-2xl uppercase leading-tight short:text-xl sm:text-4xl short:sm:text-xl">{item.title}</h3>
                    <p className="mt-3 max-w-md text-graphite-muted short:text-sm sm:text-lg">{item.text}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-4 flex gap-1 lg:mt-8">
                {steps.map((item, i) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Step ${i + 1}: ${item.title}`}
                    aria-current={i === step ? 'step' : undefined}
                    className="group flex h-8 w-8 items-center"
                  >
                    <span
                      className={`h-1 w-full rounded-full transition-colors ${
                        i <= step ? 'bg-graphite' : 'bg-line group-hover:bg-graphite-muted'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div className="mx-auto w-full max-w-[calc((100svh-19rem)*1.05)] sm:max-w-[calc((100svh-20rem)*1.55)] short:max-w-[calc((100svh-7rem)*1.25)] lg:max-w-[calc((100svh-9rem)*1.55)]">
              <Laptop lidRef={lid}>{(compact) => <Screen step={step} compact={compact} />}</Laptop>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
