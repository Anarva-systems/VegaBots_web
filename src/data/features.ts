/** built: in the alpha app. progress: partly there. planned: not built yet. */
export type State = 'built' | 'progress' | 'planned';

export interface Item {
  name: string;
  text?: string;
  state: State;
}

export interface Group {
  title: string;
  items: Item[];
}

export const STATE_LABEL: Record<State, string> = {
  built: 'Built',
  progress: 'In progress',
  planned: 'Planned',
};

// States follow the app's source audit as updated on 26 December 2026. Update them as features land.
export const FEATURES: Group[] = [
  {
    title: 'Chat and workspace',
    items: [
      { name: 'Chat you can steer', text: 'Streaming replies with stop, retry, edit and recovery when a reply stalls.', state: 'built' },
      { name: 'Threads and folders', text: 'Keep separate jobs in separate conversations.', state: 'built' },
      { name: 'Rich replies', text: 'Tables, code, maths and diagrams, drawn properly.', state: 'built' },
      { name: 'Files and attachments', text: 'Share files with a bot and browse what it works on.', state: 'built' },
      { name: 'Search and command palette', text: 'Find any bot, message or thread from the keyboard.', state: 'progress' },
      { name: 'Rooms', text: 'Group chats with several bots and mentions.', state: 'progress' },
      { name: 'Result cards and sources', text: 'Cards for results, with where each claim came from.', state: 'progress' },
      { name: 'Make gallery', text: 'Everything your bots create, in one place.', state: 'progress' },
    ],
  },
  {
    title: 'Bots and teams',
    items: [
      { name: 'Your own bots', text: 'Give each one a name, personality and job.', state: 'built' },
      { name: 'Mascot looks', text: 'Dress every bot so you can tell them apart.', state: 'built' },
      { name: 'Ready teams', text: 'Twelve teams for research, sales, support, engineering and more.', state: 'progress' },
      { name: 'Captain delegation', text: 'A lead bot that splits work and brings back results.', state: 'progress' },
      { name: 'Skills and tools per bot', text: 'Switch on only what each bot needs.', state: 'progress' },
      { name: 'Team map and shared library', text: 'See your teams and share them across an organisation.', state: 'progress' },
      { name: 'Sub-agent bots', text: 'Helpers with their own role and budget, using far fewer model calls.', state: 'planned' },
    ],
  },
  {
    title: 'Memory and learning',
    items: [
      { name: 'Memory per bot', text: 'A memory graph of people, places and projects that you can inspect.', state: 'built' },
      { name: 'Learns from mistakes', text: 'Lessons carry over, and they never loosen safety rules.', state: 'built' },
      { name: 'Vega Notch', text: 'An opt-in desktop observer that learns your routines and writing style.', state: 'built' },
      { name: 'Teach a task', text: 'Show a bot how you do something once.', state: 'progress' },
    ],
  },
  {
    title: 'Getting things done',
    items: [
      { name: 'Scheduled routines', text: 'Daily, weekday or one-off jobs that report back.', state: 'progress' },
      { name: 'Plans with checklists', text: 'Watch each step, with a budget for the run.', state: 'progress' },
      { name: 'Resume long jobs', text: 'Pick up a stopped run from where it got to.', state: 'progress' },
      { name: 'Morning brief', text: 'Calendar, important mail and decisions waiting for you.', state: 'progress' },
      { name: 'Decisions inbox', text: 'Every approval and question in one list, plus what was sent for you.', state: 'progress' },
      { name: 'Watchers and triggers', text: 'React to events under rules you switched on.', state: 'progress' },
      { name: 'Notifications', text: 'On your desktop and phone.', state: 'progress' },
    ],
  },
  {
    title: 'Safety and control',
    items: [
      { name: 'Approvals', text: 'Allow once or always, and inspect what each bot did.', state: 'built' },
      { name: 'Hard limits', text: 'Money and trading are always refused. Away mode and budgets apply.', state: 'built' },
      { name: 'Audit log', text: 'A tamper-evident record you can export.', state: 'built' },
      { name: 'Emergency stop', text: 'Freeze every bot at once.', state: 'built' },
      { name: 'Sentinel health scan', text: 'An opt-in check of your local data.', state: 'built' },
      { name: 'Saved logins', text: 'Encrypted, and filled only after you approve.', state: 'progress' },
      { name: 'Privacy centre', text: 'See, export and delete what the app holds.', state: 'progress' },
      { name: 'Undo', text: 'Restore files a bot changed.', state: 'progress' },
      { name: 'Usage and transparency', text: 'Token use and the details of each turn.', state: 'progress' },
    ],
  },
  {
    title: 'Computer and phone',
    items: [
      { name: 'Computer use', text: 'A bot drives the screen. Stop it or take over at any moment.', state: 'built' },
      { name: 'Command line', text: 'Run VegaBots without the window.', state: 'built' },
      { name: 'Desktop app', text: 'Windows first, with a tray icon.', state: 'progress' },
      { name: 'Browser per bot', text: 'Each bot gets its own profile, with a live view.', state: 'progress' },
      { name: 'Screen companion', text: 'Points to the right spot on your screen.', state: 'progress' },
      { name: 'Android app and phone control', text: 'Open apps and carry out steps on your phone.', state: 'progress' },
      { name: '“Hey Vega” and voice island', text: 'Call your assistant without opening the app.', state: 'progress' },
      { name: 'Background workspace', text: 'A bot works on its own screen while you keep using yours.', state: 'progress' },
      { name: 'Local virtual machine', text: 'A sealed workspace for each bot.', state: 'planned' },
      { name: 'iPhone and iPad companion', text: 'With Siri and the share sheet.', state: 'planned' },
    ],
  },
  {
    title: 'Voice',
    items: [
      { name: 'Talk and listen', text: 'Speak your request and hear the reply, using a cloud speech service.', state: 'built' },
      { name: 'Live calls', text: 'A spoken conversation with one bot or a group.', state: 'progress' },
      { name: 'Cloned voices', text: 'Only with the speaker’s consent.', state: 'progress' },
    ],
  },
  {
    title: 'Your data and account',
    items: [
      { name: 'Local-first storage', text: 'Chats, memory and files are stored on your devices.', state: 'built' },
      { name: 'Three languages', text: 'English, Telugu and Hindi.', state: 'built' },
      { name: 'Guided setup and profile', text: 'Add your name, picture and model key, then connect Google or Slack.', state: 'progress' },
      { name: 'Admin portal and self-hosting', text: 'For teams that run their own cloud.', state: 'built' },
      { name: 'Sign-in and device pairing', text: 'With recovery codes.', state: 'progress' },
      { name: 'Encrypted sync', text: 'End to end, between your own devices.', state: 'progress' },
      { name: 'Backup and import', text: 'Including data from the older VegaBots.', state: 'progress' },
      { name: 'Plans and billing', text: 'A free tier with clear caps.', state: 'progress' },
      { name: 'Public releases and updates', text: 'Signed installers that update themselves.', state: 'planned' },
      { name: 'Anonymous analytics', text: 'Off unless you switch it on.', state: 'planned' },
    ],
  },
];

export const CONNECT: Group[] = [
  {
    title: 'Models',
    items: [
      { name: 'Claude', text: 'Through Vega Cloud or with your own key.', state: 'built' },
      { name: 'Other providers', text: 'OpenAI-compatible APIs, Amazon Bedrock and free models.', state: 'built' },
      { name: 'Local models', text: 'Ollama and LM Studio on your computer.', state: 'built' },
      { name: 'Model per bot or message', text: 'Pick the right one for each job.', state: 'progress' },
      { name: 'Coding engines', text: 'Claude Code, Codex, OpenCode, Gemini CLI, Copilot, Goose, Cline, OpenHands and Aider.', state: 'progress' },
    ],
  },
  {
    title: 'Apps',
    items: [
      { name: 'Gmail and Google Calendar', text: 'With more than one account.', state: 'built' },
      { name: 'Your own MCP servers', text: 'Local or remote tools, under the same approvals.', state: 'built' },
      { name: 'VegaBots as an MCP server', text: 'Use it from your other tools.', state: 'progress' },
      { name: 'Composio app catalogue', text: 'One-tap connections to many more apps.', state: 'planned' },
      { name: 'HighLevel and Growably', state: 'planned' },
    ],
  },
  {
    title: 'Channels',
    items: [
      { name: 'Slack', text: 'Message your bots where your team already talks.', state: 'built' },
      { name: 'Telegram', state: 'progress' },
      { name: 'WhatsApp and Instagram', state: 'progress' },
      { name: 'Microsoft Teams', state: 'progress' },
    ],
  },
];
