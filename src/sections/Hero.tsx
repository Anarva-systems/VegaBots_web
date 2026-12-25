import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../lib/motion';

const FRAMES = 72;
const frameSrc = (i: number) => `/renders/hero/${String(i).padStart(3, '0')}.webp`;

// Scroll progress at which each caption takes over. Matches the holds in
// HERO_PATH in scripts/render_mascot.py.
const STARTS = [0, 0.26, 0.62, 0.9];

const captions = [
  {
    title: 'Your own team of AI agents',
    body: 'Specialist bots for research, sales, code and admin. They work on your devices, with the model accounts you choose.',
  },
  {
    title: 'They ask before anything that matters',
    body: 'A bot can draft, search and plan. Sending, changing or deleting waits for your approval.',
  },
  {
    title: 'Start on your PC, approve from your phone',
    body: 'Built for Windows and Android, so a task doesn’t stall when you leave your desk.',
  },
  {
    title: 'Twelve specialists and one captain',
    body: 'Pick a bot for the job, or give Vega the goal and let it split the work.',
  },
];

function Actions({ disabled }: { disabled?: boolean }) {
  return (
    <div inert={disabled} className="mt-7 flex flex-wrap gap-3">
      <a href="#download" className="button-solid px-4 sm:px-6">
        Download VegaBots
      </a>
      <a href="#team" className="button-line px-4 sm:px-6">
        Meet the bots
      </a>
    </div>
  );
}

/** Draws the Blender camera move, one frame per scroll position. */
function useScrollFrames(enabled: boolean) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(0);
  const [painted, setPainted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!enabled || !section || !canvas || !context) return;

    const images = Array.from({ length: FRAMES }, () => new Image());
    let current = 0;
    let drawn = '';
    let raf = 0;

    const progress = () => {
      const rect = section.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      return travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
    };

    const draw = () => {
      const target = progress();
      // Ease towards the scroll position so wheel steps read as one camera move.
      current += (target - current) * 0.18;
      if (Math.abs(target - current) < 0.0005) current = target;

      let index = Math.round(current * (FRAMES - 1));
      while (index > 0 && !(images[index].complete && images[index].naturalWidth)) index -= 1;
      const image = images[index];
      const size = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio, 2));
      const key = `${index}:${size}`;
      if (image.complete && image.naturalWidth && key !== drawn && size > 0) {
        canvas.width = canvas.height = size;
        context.drawImage(image, 0, 0, size, size);
        drawn = key;
        setPainted(true);
      }

      setStep(STARTS.reduce((found, start, i) => (target >= start ? i : found), 0));
      raf = requestAnimationFrame(draw);
    };

    images.forEach((image, i) => {
      image.decoding = 'async';
      image.src = frameSrc(i);
    });

    // Only run the loop while the hero is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(draw);
    });
    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  return { sectionRef, canvasRef, step, painted };
}

export function Hero() {
  const reduced = useReducedMotion();
  const { sectionRef, canvasRef, step, painted } = useScrollFrames(!reduced);

  if (reduced) {
    return (
      <section id="top" className="bg-stage pt-16">
        <div className="wrap grid items-center gap-6 py-12 lg:grid-cols-2">
          <div>
            <h1 className="display text-[clamp(2.5rem,6vw,5rem)]">{captions[0].title}</h1>
            <p className="mt-5 max-w-md text-lg text-mute">{captions[0].body}</p>
            <Actions />
          </div>
          <img src={frameSrc(0)} alt="The VegaBots mascot" width={960} height={960} className="w-full" />
        </div>
        <ul className="wrap grid gap-8 pb-14 md:grid-cols-3">
          {captions.slice(1).map((caption) => (
            <li key={caption.title}>
              <h2 className="display text-2xl">{caption.title}</h2>
              <p className="mt-3 text-mute">{caption.body}</p>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section ref={sectionRef} id="top" className="relative h-[360svh] bg-stage">
      <div className="sticky top-0 h-svh min-h-[34rem] overflow-hidden">
        <div className="wrap relative flex h-full flex-col pt-16 lg:block">
          <div className="relative min-h-0 flex-1 lg:absolute lg:inset-y-16 lg:left-[34%] lg:right-0">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative aspect-square h-full max-h-full max-w-full">
                {!painted && (
                  <img src={frameSrc(0)} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full" />
                )}
                <canvas
                  ref={canvasRef}
                  role="img"
                  aria-label="The VegaBots mascot, turning as you scroll"
                  className="relative h-full w-full"
                />
              </div>
            </div>
          </div>

          <div className="relative h-[20rem] shrink-0 sm:h-64 lg:h-full lg:w-[42%]">
            {captions.map((caption, i) => {
              const Heading = i === 0 ? 'h1' : 'h2';
              const active = i === step;
              return (
                <div
                  key={caption.title}
                  className={`absolute inset-x-0 top-0 transition-[opacity,transform] duration-500 lg:top-1/2 ${
                    active
                      ? 'opacity-100 lg:-translate-y-1/2'
                      : 'pointer-events-none translate-y-3 opacity-0 lg:-translate-y-[calc(50%-0.75rem)]'
                  }`}
                >
                  <Heading className="display text-[clamp(2rem,4.3vw,3.9rem)]">{caption.title}</Heading>
                  <p className="mt-4 max-w-md text-base text-mute sm:text-lg">{caption.body}</p>
                  {i === 0 && <Actions disabled={!active} />}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
