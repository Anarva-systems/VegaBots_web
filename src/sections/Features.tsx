const specs = [
  {
    name: 'Across your devices',
    text: 'Start a task on your computer and follow it, or approve it, from your phone.',
    detail: ['Windows', 'Android', 'Live approvals'],
  },
  {
    name: 'Teams of bots',
    text: 'Big goals become tasks you can track, with retries and limits that stop bots looping.',
    detail: ['Task graph', 'Retry rules', 'Loop guards'],
  },
  {
    name: 'Safest route first',
    text: 'Plain code and system features are used before a bot is allowed to drive the screen.',
    detail: ['Code', 'System APIs', 'Computer use as a fallback'],
  },
  {
    name: 'Models and cost',
    text: 'Small models handle simple requests and large ones handle hard reasoning, within your limit.',
    detail: ['Local models', 'Your own API keys', 'Spending limits'],
  },
  {
    name: 'You stay in charge',
    text: 'See what the bots remember and what they did.',
    detail: ['Approval gates', 'Audit log', 'Memory you can inspect'],
  },
];

const routes = [
  { name: 'Official APIs and OAuth', text: 'Direct, permitted access wherever an app offers it.' },
  { name: 'MCP servers', text: 'Local or remote tools and data through the Model Context Protocol.' },
  { name: 'Isolated browser', text: 'You sign in yourself. The bot never sees your password.' },
  { name: 'Phone actions', text: 'Android intents, so apps on your phone can do the step.' },
];

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="wrap py-20 sm:py-28">
      <h2 id="features-title" className="display text-4xl sm:text-6xl">
        What’s inside
      </h2>
      <dl className="mt-12 border-t border-ink">
        {specs.map((spec) => (
          <div key={spec.name} className="grid gap-3 border-b border-line py-7 lg:grid-cols-[4fr_5fr_3fr] lg:gap-10">
            <dt className="display text-2xl">{spec.name}</dt>
            <dd className="max-w-xl text-lg text-mute">{spec.text}</dd>
            <dd>
              <ul className="text-sm font-medium leading-7">
                {spec.detail.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <h3 className="display mt-24 text-3xl sm:text-4xl">Connect your apps without handing over passwords</h3>
      <ul className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {routes.map((route) => (
          <li key={route.name} className="border-t-2 border-ink pt-4">
            <h4 className="text-lg font-bold">{route.name}</h4>
            <p className="mt-2 text-mute">{route.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
