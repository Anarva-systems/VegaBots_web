const groups = [
  {
    title: 'Models',
    items: [
      { name: 'Claude', text: 'Through Vega Cloud or with your own key.' },
      { name: 'Other providers', text: 'OpenAI-compatible APIs, Amazon Bedrock and free models.' },
      { name: 'Local models', text: 'Ollama and LM Studio on your computer.' },
    ],
  },
  {
    title: 'Apps',
    items: [
      { name: 'Gmail and Google Calendar', text: 'With more than one account.' },
      { name: 'Slack', text: 'Message your bots where your team already talks.' },
      { name: 'Your own MCP servers', text: 'Local or remote tools, under the same approvals.' },
    ],
  },
];

export function Connect() {
  return (
    <section id="connect" aria-labelledby="connect-title" className="border-t border-line">
      <div className="wrap py-20 sm:py-28">
        <div className="max-w-2xl">
          <h2 id="connect-title" className="title">
            Bring your own models and apps
          </h2>
          <p className="mt-5 text-lg text-graphite-muted">
            Whatever does the thinking, every action still passes through the same checks and approvals.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {groups.map((group) => (
            <div key={group.title} className="rounded-2xl bg-stage p-6 sm:p-8">
              <h3 className="font-display text-2xl uppercase">{group.title}</h3>
              <ul className="mt-4">
                {group.items.map((item) => (
                  <li key={item.name} className="border-t border-graphite/15 py-4">
                    <h4 className="font-bold">{item.name}</h4>
                    <p className="mt-1 text-sm text-graphite-muted">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
