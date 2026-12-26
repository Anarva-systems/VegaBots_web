import { StateTag } from '../components/StateTag';
import { CONNECT } from '../data/features';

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

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {CONNECT.map((group) => (
            <div key={group.title} className="rounded-2xl bg-stage p-6 sm:p-8">
              <h3 className="font-display text-2xl uppercase">{group.title}</h3>
              <ul className="mt-4">
                {group.items.map((item) => (
                  <li key={item.name} className="border-t border-graphite/15 py-4">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-bold">{item.name}</h4>
                      <StateTag state={item.state} />
                    </div>
                    {item.text && <p className="mt-1 text-sm text-graphite-muted">{item.text}</p>}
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
