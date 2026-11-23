export interface BotData {
  id: string;
  number: string;
  name: string;
  role: string;
  colorName: 'teal' | 'yellow' | 'pink' | 'cyan' | 'purple' | 'orange' | 'red' | 'blue' | 'green' | 'coral';
  colorHex: string;
  bgHex: string;
  tags: string[];
  summary: string;
  prompt: string;
  isCaptain?: boolean;
}

export const COLOR_MAP: Record<string, { hex: string; lightBg: string; text: string; glow: string }> = {
  teal: { hex: '#14B8A6', lightBg: '#CCFBF1', text: '#0F766E', glow: 'rgba(20, 184, 166, 0.4)' },
  yellow: { hex: '#EAB308', lightBg: '#FEF9C3', text: '#854D0E', glow: 'rgba(234, 179, 8, 0.4)' },
  pink: { hex: '#EC4899', lightBg: '#FCE7F3', text: '#9D174D', glow: 'rgba(236, 72, 153, 0.4)' },
  cyan: { hex: '#06B6D4', lightBg: '#CFFAFE', text: '#0E7490', glow: 'rgba(6, 182, 212, 0.4)' },
  purple: { hex: '#A855F7', lightBg: '#F3E8FF', text: '#7E22CE', glow: 'rgba(168, 85, 247, 0.4)' },
  orange: { hex: '#F97316', lightBg: '#FFEDD5', text: '#C2410C', glow: 'rgba(249, 115, 22, 0.4)' },
  red: { hex: '#EF4444', lightBg: '#FEE2E2', text: '#B91C1C', glow: 'rgba(239, 68, 68, 0.4)' },
  blue: { hex: '#3B82F6', lightBg: '#DBEAFE', text: '#1D4ED8', glow: 'rgba(59, 130, 246, 0.4)' },
  green: { hex: '#10B981', lightBg: '#D1FAE5', text: '#047857', glow: 'rgba(16, 185, 129, 0.4)' },
  coral: { hex: '#F43F5E', lightBg: '#FFE4E6', text: '#BE123C', glow: 'rgba(244, 63, 94, 0.4)' },
};

// Curated 12 orbital lead bots (only the star-marked ones, with star icons removed)
export const ORBITAL_BOTS: BotData[] = [
  {
    id: 'sirius',
    number: '01',
    name: 'Sirius',
    role: 'Research Lead',
    colorName: 'yellow',
    colorHex: '#EAB308',
    bgHex: '#FEF9C3',
    tags: ['Deep Research', 'Synthesis', 'Benchmarking'],
    summary: 'Directs intelligence pipelines, synthesizes industry reports, and audits competitive moats.',
    prompt: 'Compile full-spectrum market landscape and patent moats.',
  },
  {
    id: 'regulus',
    number: '02',
    name: 'Regulus',
    role: 'Executive Assistant',
    colorName: 'blue',
    colorHex: '#3B82F6',
    bgHex: '#DBEAFE',
    tags: ['Briefings', 'Calendar Audit', 'Priority Shield'],
    summary: 'Shields executive calendar, prepares hyper-focused executive memos, and filters noise.',
    prompt: 'Draft high-priority daily briefing with action items and follow-ups.',
  },
  {
    id: 'bellatrix',
    number: '03',
    name: 'Bellatrix',
    role: 'Onboarding Lead',
    colorName: 'cyan',
    colorHex: '#06B6D4',
    bgHex: '#CFFAFE',
    tags: ['User Activation', 'Guided Tours', 'Retention Loops'],
    summary: 'Designs engaging activation flows that guide users to their key "aha" moments in minutes.',
    prompt: 'Create personalized first-session walkthrough based on user role.',
  },
  {
    id: 'polaris',
    number: '04',
    name: 'Polaris',
    role: 'ICP & Positioning Strategist',
    colorName: 'green',
    colorHex: '#10B981',
    bgHex: '#D1FAE5',
    tags: ['Ideal Customer', 'Category Design', 'Value Prop'],
    summary: 'Defines positioning strategy, sharper value propositions, and precise ICP criteria.',
    prompt: 'Refine value proposition statements targeting mid-market CTOs.',
  },
  {
    id: 'mimosa',
    number: '05',
    name: 'Mimosa',
    role: 'Outreach Strategist',
    colorName: 'purple',
    colorHex: '#A855F7',
    bgHex: '#F3E8FF',
    tags: ['Multi-Touch', 'Sequences', 'Cadence Optimization'],
    summary: 'Architects multi-channel outreach campaigns across email, LinkedIn, and warm referrals.',
    prompt: 'Design 14-day multi-channel touchpoint cadence for enterprise prospects.',
  },
  {
    id: 'fomalhaut',
    number: '06',
    name: 'Fomalhaut',
    role: 'Workflow Test Engineer',
    colorName: 'coral',
    colorHex: '#F43F5E',
    bgHex: '#FFE4E6',
    tags: ['End-to-End', 'Simulations', 'Failure Modes'],
    summary: 'Simulates edge conditions in complex agentic chains to eliminate silent system breakages.',
    prompt: 'Run stress test simulation with concurrent user traffic and network spikes.',
  },
  {
    id: 'hamal',
    number: '07',
    name: 'Hamal',
    role: 'Tech Lead',
    colorName: 'cyan',
    colorHex: '#06B6D4',
    bgHex: '#CFFAFE',
    tags: ['Architecture', 'Tech Debt', 'Code Standards'],
    summary: 'Guards architectural integrity, leads code reviews, and steers tech stack evolution.',
    prompt: 'Review pull request for concurrency hazards and architectural fit.',
  },
  {
    id: 'diphda',
    number: '08',
    name: 'Diphda',
    role: 'Sales Operations Analyst',
    colorName: 'orange',
    colorHex: '#F97316',
    bgHex: '#FFEDD5',
    tags: ['Territory Planning', 'Commission Logic', 'Conversion Rates'],
    summary: 'Optimizes rep quota distribution, conversion funnel velocity, and sales tooling stacks.',
    prompt: 'Analyze conversion bottleneck between initial discovery and technical demo stages.',
  },
  {
    id: 'peacock',
    number: '09',
    name: 'Peacock',
    role: 'Lead Researcher',
    colorName: 'blue',
    colorHex: '#3B82F6',
    bgHex: '#DBEAFE',
    tags: ['Industry Reports', 'Data Surveys', 'Original Insights'],
    summary: 'Publishes proprietary research reports and data surveys that position the brand as authority.',
    prompt: 'Synthesize proprietary survey results into a downloadable benchmarking whitepaper.',
  },
  {
    id: 'alnair',
    number: '10',
    name: 'Alnair',
    role: 'Strategy Analyst',
    colorName: 'green',
    colorHex: '#10B981',
    bgHex: '#D1FAE5',
    tags: ['Moat Analysis', 'Scenario Modeling', 'M&A Radar'],
    summary: 'Runs game-theory scenarios on competitor moves and stress-tests long-term company strategy.',
    prompt: 'Simulate market outcomes if key competitor reduces platform fees by 50%.',
  },
  {
    id: 'wasat',
    number: '11',
    name: 'Wasat',
    role: 'Growth Lead',
    colorName: 'cyan',
    colorHex: '#06B6D4',
    bgHex: '#CFFAFE',
    tags: ['Acquisition Engine', 'PLG', 'Organic Flywheels'],
    summary: 'Orchestrates product-led growth flywheels and self-serve customer acquisition channels.',
    prompt: 'Audit self-serve checkout funnel and identify highest drop-off touchpoints.',
  },
  {
    id: 'algorab',
    number: '12',
    name: 'Algorab',
    role: 'SEO Strategist',
    colorName: 'blue',
    colorHex: '#3B82F6',
    bgHex: '#DBEAFE',
    tags: ['Domain Authority', 'Pillar Architecture', 'Organic Moats'],
    summary: 'Builds comprehensive organic search moats through topic clusters and strategic link architecture.',
    prompt: 'Outline programmatic SEO strategy targeting cross-platform tool combinations.',
  },
];

// Central Supreme Captain
export const CAPTAIN_VEGA: BotData = {
  id: 'vega',
  number: '13',
  name: 'Vega',
  role: 'Captain',
  colorName: 'green',
  colorHex: '#10B981',
  bgHex: '#D1FAE5',
  tags: ['Orchestrator', 'Autonomous Core', 'Privacy Guard'],
  summary: 'Supreme orchestrator of the entire agent collective. Coordinates multi-agent missions completely offline with zero shared credentials.',
  prompt: 'Command the full agent collective for end-to-end task execution.',
  isCaptain: true,
};

// Full roster
export const ALL_BOTS: BotData[] = [...ORBITAL_BOTS, CAPTAIN_VEGA];
