export type Team = 'captain' | 'research' | 'market' | 'engineering' | 'operations';

export const TEAMS: { id: Exclude<Team, 'captain'>; label: string }[] = [
  { id: 'research', label: 'Research' },
  { id: 'market', label: 'Go to market' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'operations', label: 'Operations' },
];

export interface Bot {
  /** Also the file name of the render in public/renders/bots. */
  id: string;
  name: string;
  role: string;
  team: Team;
  skills: string[];
  summary: string;
  prompt: string;
}

// Vega first: the catalogue shows the captain as the large tile.
export const BOTS: Bot[] = [
  {
    id: 'vega',
    name: 'Vega',
    role: 'Captain',
    team: 'captain',
    skills: ['Delegation', 'Multi-bot tasks', 'Approvals'],
    summary: 'Splits your goal into tasks, hands them to the right specialists and brings the results back to you.',
    prompt: 'Plan this launch, assign each part to a bot and report back.',
  },
  {
    id: 'sirius',
    name: 'Sirius',
    role: 'Research Lead',
    team: 'research',
    skills: ['Deep Research', 'Synthesis', 'Benchmarking'],
    summary: 'Runs research, pulls industry reports together and compares you with competitors.',
    prompt: 'Map our market, the main competitors and the patents that protect them.',
  },
  {
    id: 'regulus',
    name: 'Regulus',
    role: 'Executive Assistant',
    team: 'operations',
    skills: ['Briefings', 'Calendar Audit', 'Priority Shield'],
    summary: 'Protects your calendar, writes short briefings and filters out the noise.',
    prompt: 'Write today’s briefing with my action items and follow-ups.',
  },
  {
    id: 'bellatrix',
    name: 'Bellatrix',
    role: 'Onboarding Lead',
    team: 'operations',
    skills: ['User Activation', 'Guided Tours', 'Retention Loops'],
    summary: 'Designs the first session so new users reach something useful within minutes.',
    prompt: 'Draft a first-session walkthrough for each user role.',
  },
  {
    id: 'polaris',
    name: 'Polaris',
    role: 'ICP & Positioning Strategist',
    team: 'market',
    skills: ['Ideal Customer', 'Category Design', 'Value Prop'],
    summary: 'Works out who your best customers are and how to describe your product to them.',
    prompt: 'Rewrite our value proposition for CTOs at mid-size companies.',
  },
  {
    id: 'mimosa',
    name: 'Mimosa',
    role: 'Outreach Strategist',
    team: 'market',
    skills: ['Multi-Touch', 'Sequences', 'Cadence Optimization'],
    summary: 'Plans outreach across email, LinkedIn and warm introductions.',
    prompt: 'Plan a 14-day outreach sequence for enterprise prospects.',
  },
  {
    id: 'fomalhaut',
    name: 'Fomalhaut',
    role: 'Workflow Test Engineer',
    team: 'engineering',
    skills: ['End-to-End', 'Simulations', 'Failure Modes'],
    summary: 'Tests your agent workflows against edge cases so they don’t fail silently.',
    prompt: 'Stress-test this workflow with many users at once and a slow network.',
  },
  {
    id: 'hamal',
    name: 'Hamal',
    role: 'Tech Lead',
    team: 'engineering',
    skills: ['Architecture', 'Tech Debt', 'Code Standards'],
    summary: 'Reviews code, guards the architecture and keeps technical debt in view.',
    prompt: 'Review this pull request for concurrency bugs and fit with our architecture.',
  },
  {
    id: 'diphda',
    name: 'Diphda',
    role: 'Sales Operations Analyst',
    team: 'market',
    skills: ['Territory Planning', 'Commission Logic', 'Conversion Rates'],
    summary: 'Looks after quotas, the sales funnel and the tools your reps use.',
    prompt: 'Find where deals stall between the first call and the technical demo.',
  },
  {
    id: 'peacock',
    name: 'Peacock',
    role: 'Lead Researcher',
    team: 'research',
    skills: ['Industry Reports', 'Data Surveys', 'Original Insights'],
    summary: 'Turns surveys and data into research reports your brand can publish.',
    prompt: 'Turn these survey results into a benchmark report.',
  },
  {
    id: 'alnair',
    name: 'Alnair',
    role: 'Strategy Analyst',
    team: 'research',
    skills: ['Moat Analysis', 'Scenario Modeling', 'M&A Radar'],
    summary: 'Models what competitors might do next and tests your strategy against it.',
    prompt: 'What happens if our main competitor cuts fees by 50%?',
  },
  {
    id: 'wasat',
    name: 'Wasat',
    role: 'Growth Lead',
    team: 'market',
    skills: ['Acquisition Engine', 'PLG', 'Organic Flywheels'],
    summary: 'Improves how people find, try and buy your product on their own.',
    prompt: 'Audit our self-serve checkout and find the biggest drop-off.',
  },
  {
    id: 'algorab',
    name: 'Algorab',
    role: 'SEO Strategist',
    team: 'market',
    skills: ['Domain Authority', 'Pillar Architecture', 'Organic Moats'],
    summary: 'Plans topic clusters and links so your site ranks in search.',
    prompt: 'Outline a programmatic SEO plan for tool-comparison searches.',
  },
];
