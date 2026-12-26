/** Family of mascot renders in public/renders/team. */
export type Tone = 'slate' | 'clay' | 'moss' | 'sand';

export interface ReadyTeam {
  id: string;
  name: string;
  tone: Tone;
  tagline: string;
  /** Captain first. */
  bots: { name: string; role: string; does: string }[];
}

export const RENDERS: Record<Tone, number> = { slate: 3, clay: 5, moss: 2, sand: 2 };

// Mirrors the ready teams that ship with the app (app/library/teams).
export const TEAMS: ReadyTeam[] = [
  {
    id: 'research',
    name: 'Research',
    tone: 'slate',
    tagline: 'Explain what changed in your market, with sources and dates.',
    bots: [
      { name: 'Insight Synthesizer', role: 'Research Lead', does: 'Turns the findings into one brief you can act on.' },
      { name: 'Horizon', role: 'Market Watcher', does: 'Watches the sources you choose for changes.' },
      { name: 'Competitive Diff', role: 'Change Analyst', does: 'Reports exactly what a competitor changed.' },
      { name: 'PriceWatch', role: 'Pricing Analyst', does: 'Tracks published prices, tiers and discounts.' },
      { name: 'EchoMind', role: 'Audience Listener', does: 'Sums up what buyers say in public reviews and forums.' },
    ],
  },
  {
    id: 'competitor-watch',
    name: 'Competitor Watch',
    tone: 'slate',
    tagline: 'Turn changes at your competitors into a short decision brief.',
    bots: [
      { name: 'Prism', role: 'Strategy Analyst', does: 'Judges what a change means and whether to respond.' },
      { name: 'Watcher', role: 'Competitive Researcher', does: 'Collects dated public evidence of what moved.' },
    ],
  },
  {
    id: 'marketing',
    name: 'Marketing',
    tone: 'clay',
    tagline: 'Find a position, make the launch assets and decide whether to scale.',
    bots: [
      { name: 'Maya', role: 'Growth Lead', does: 'Chooses the bet, the success measure and the priorities.' },
      { name: 'Echo', role: 'Creative and Copy Lead', does: 'Builds the concept, message and assets.' },
      { name: 'Orbit', role: 'Distribution Lead', does: 'Plans repeatable distribution that isn’t spam.' },
      { name: 'Lens', role: 'Growth Analyst', does: 'Measures results and recommends the next step.' },
    ],
  },
  {
    id: 'sales',
    name: 'Sales',
    tone: 'clay',
    tagline: 'Turn qualified accounts into approved outreach, meetings and deals.',
    bots: [
      { name: 'Archer', role: 'Outreach Strategist', does: 'Picks the angle, the channel and when to stop.' },
      { name: 'Pitch', role: 'Messaging Writer', does: 'Writes short, specific messages from verified facts.' },
      { name: 'Ledger', role: 'CRM and Pipeline Manager', does: 'Keeps the pipeline true to what really happened.' },
      { name: 'Briefcase', role: 'Meeting Intelligence', does: 'Prepares meetings and writes up the decisions.' },
      { name: 'Forge', role: 'Proposal Writer', does: 'Turns agreed scope into a proposal.' },
      { name: 'Closer', role: 'Sales Coach', does: 'Reviews calls and threads against the plan.' },
    ],
  },
  {
    id: 'seo',
    name: 'SEO Growth',
    tone: 'clay',
    tagline: 'Turn search evidence into prioritised fixes and content briefs.',
    bots: [
      { name: 'Nova', role: 'SEO Strategist', does: 'Sets the roadmap and coordinates the team.' },
      { name: 'Scout', role: 'Keyword Researcher', does: 'Maps intent, clusters and gaps.' },
      { name: 'Atlas', role: 'Technical SEO Auditor', does: 'Finds crawl, indexing and speed problems.' },
      { name: 'Quill', role: 'SEO Content Editor', does: 'Writes briefs and content from the opportunities.' },
    ],
  },
  {
    id: 'revenue',
    name: 'Revenue Intelligence',
    tone: 'clay',
    tagline: 'Turn a target market into qualified accounts with sources.',
    bots: [
      { name: 'Northstar', role: 'Positioning Strategist', does: 'Defines your ideal customer.' },
      { name: 'Beacon', role: 'Prospect Discovery', does: 'Finds matching companies from public sources.' },
      { name: 'DeepScan', role: 'Company Researcher', does: 'Builds an evidence-backed profile of each account.' },
      { name: 'Gatekeeper', role: 'Lead Qualifier', does: 'Scores each account and explains the score.' },
      { name: 'Bridge', role: 'Buyer Mapper', does: 'Works out who decides and what they care about.' },
    ],
  },
  {
    id: 'customer-success',
    name: 'Customer Success',
    tone: 'sand',
    tagline: 'Onboard, support, keep and grow the customers you already won.',
    bots: [
      { name: 'Launch', role: 'Onboarding Lead', does: 'Runs the first weeks after a sale.' },
      { name: 'Resolve', role: 'Support Specialist', does: 'Answers questions and cites where the answer came from.' },
      { name: 'AtlasCare', role: 'Knowledge Curator', does: 'Keeps your help articles true and current.' },
      { name: 'Harbor', role: 'Customer Success Manager', does: 'Tracks goals, value delivered and promises owed.' },
      { name: 'Pulse', role: 'Churn Analyst', does: 'Spots early signs that a customer may leave.' },
      { name: 'Upsell', role: 'Expansion Specialist', does: 'Suggests upgrades only where usage supports them.' },
    ],
  },
  {
    id: 'inbox-follow-up',
    name: 'Inbox Follow-up',
    tone: 'sand',
    tagline: 'Find sales conversations that went quiet and draft the follow-up. Nothing sends by itself.',
    bots: [
      { name: 'Keeper', role: 'Sales Operations Analyst', does: 'Tracks which threads are due and who opted out.' },
      { name: 'Nudge', role: 'Follow-up Writer', does: 'Drafts short replies from the real exchange.' },
    ],
  },
  {
    id: 'reddit-leads',
    name: 'Reddit Lead Miner',
    tone: 'sand',
    tagline: 'Surface high-intent conversations each morning and suggest a useful reply.',
    bots: [
      { name: 'Scout', role: 'Lead Researcher', does: 'Finds threads and shows why they fit.' },
      { name: 'Relay', role: 'Outreach Writer', does: 'Drafts replies that help first.' },
    ],
  },
  {
    id: 'engineering',
    name: 'Engineering',
    tone: 'moss',
    tagline: 'Turn a product change into a plan, a reviewed build and a release decision.',
    bots: [
      { name: 'Ada', role: 'Tech Lead', does: 'Scopes the work and makes the trade-offs clear.' },
      { name: 'Lin', role: 'Backend Engineer', does: 'Owns APIs, data and security boundaries.' },
      { name: 'Pixel', role: 'Frontend Engineer', does: 'Owns interaction, accessibility and visual quality.' },
      { name: 'Rigel', role: 'QA and Release Engineer', does: 'Reproduces bugs and checks release readiness.' },
    ],
  },
  {
    id: 'platform',
    name: 'Platform Engineering',
    tone: 'moss',
    tagline: 'Keep an agent platform tested, secure, observable and connected.',
    bots: [
      { name: 'Sentinel', role: 'Workflow Test Engineer', does: 'Checks that a workflow really changed what it claims.' },
      { name: 'Aegis', role: 'Security Auditor', does: 'Looks for credential, permission and injection risks.' },
      { name: 'SRE-One', role: 'Reliability Engineer', does: 'Owns retries, restarts and recovery.' },
      { name: 'Benchmark', role: 'Evaluation Engineer', does: 'Measures success rate, speed and cost.' },
      { name: 'Connect', role: 'Integrations Engineer', does: 'Owns sign-in scopes, webhooks and rate limits.' },
    ],
  },
  {
    id: 'exec-ops',
    name: 'Executive Operations',
    tone: 'sand',
    tagline: 'Keep your week, decisions and projects moving.',
    bots: [
      { name: 'Alfred', role: 'Executive Assistant', does: 'Prepares your day and flags double bookings.' },
      { name: 'Conductor', role: 'Project Manager', does: 'Keeps every deliverable owned and dated.' },
    ],
  },
];
