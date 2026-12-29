const models = [
  { name: 'Claude', text: 'Through Vega Cloud or with your own key.' },
  { name: 'Other providers', text: 'OpenAI-compatible APIs, Amazon Bedrock and free models.' },
  { name: 'Local models', text: 'Ollama and LM Studio on your computer.' },
];

const apps = [
  { name: 'Gmail and Google Calendar', text: 'With more than one account.' },
  { name: 'Slack', text: 'Message your bots where your team already talks.' },
  { name: 'Your own MCP servers', text: 'Local or remote tools, under the same approvals.' },
];

function Group({ title, items }: { title: string; items: typeof models }) {
  return (
    <div>
      <h3 className="text-center font-display text-2xl uppercase lg:text-left">{title}</h3>
      <ul className="mt-4 grid gap-3">
        {items.map((item) => (
          <li key={item.name} className="rounded-2xl bg-stage px-5 py-4 lg:min-h-[104px]">
            <h4 className="font-bold">{item.name}</h4>
            <p className="mt-1 text-sm text-graphite-muted">{item.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The line that joins one side to the checks: across on wide screens, down on narrow ones. */
function Join() {
  return <span aria-hidden="true" className="mx-auto h-10 w-0.5 bg-graphite lg:h-0.5 lg:w-full lg:self-center" />;
}

export function Connect() {
  return (
    <section id="connect" aria-labelledby="connect-title" className="border-t border-line">
      <div className="wrap py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="connect-title" className="title">
            Bring your own models and apps
          </h2>
          <p className="mt-6 text-lg text-graphite-muted">
            Whatever does the thinking, every action still passes through the same checks and approvals.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-[1fr_48px_220px_48px_1fr] lg:items-stretch">
          <Group title="Models" items={models} />
          <Join />
          <div className="flex flex-col items-center justify-center rounded-3xl bg-graphite px-6 py-8 text-center text-white lg:mt-12">
            <img src="/vega_logo.png" alt="" width={72} height={72} loading="lazy" className="h-[72px] w-[72px] mix-blend-screen invert" />
            <p className="mt-3 font-display text-2xl uppercase leading-tight">Checks and approvals</p>
          </div>
          <Join />
          <Group title="Apps" items={apps} />
        </div>
      </div>
    </section>
  );
}
