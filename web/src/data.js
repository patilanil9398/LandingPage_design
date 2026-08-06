/* ─────────────────────────────────────────────────────────────
   Demo data. Every number is a placeholder pending real
   telemetry — see LANDING-SPEC.md appendix.
   ───────────────────────────────────────────────────────────── */

/* ══════════ NAV — three-group mega panel ══════════ */
export const megaMenu = [
  {
    heading: 'Product',
    items: [
      { icon: 'studio',  title: 'The Studio',      desc: 'Edit the feature before any code exists', href: '#studio' },
      { icon: 'file',    title: 'The File',        desc: 'What FeatureOS actually hands you',       href: '#thefile' },
      { icon: 'anatomy', title: 'File anatomy',    desc: 'All 15 sections, explained',              href: '#anatomy' },
      { icon: 'stack',   title: 'Stack support',   desc: 'Every mapping we ship',                   href: '#stack' },
    ],
  },
  {
    heading: 'Library',
    items: [
      { icon: 'auth',    title: 'Auth & accounts', desc: '38 blueprints', href: '#library', badge: '38' },
      { icon: 'pay',     title: 'Payments',        desc: '24 blueprints', href: '#library', badge: '24' },
      { icon: 'dash',    title: 'Dashboards',      desc: '31 blueprints', href: '#library', badge: '31' },
      { icon: 'crud',    title: 'CRUD & admin',    desc: '46 blueprints', href: '#library', badge: '46' },
    ],
  },
  {
    heading: 'Resources',
    items: [
      { icon: 'docs',    title: 'Documentation',   desc: 'Guides and reference',        href: '#stack' },
      { icon: 'calc',    title: 'Cost calculator', desc: 'What it costs for your team', href: '#calculator' },
      { icon: 'shield',  title: 'Privacy note',    desc: 'Why we never read your code', href: '#privacy' },
      { icon: 'faq',     title: 'FAQ',             desc: 'The questions we get most',   href: '#faq' },
    ],
  },
]

export const megaPromo = {
  title: 'See a real example file',
  desc: 'The complete AI_Implementation.md for a Razorpay checkout — 340 lines, nothing hidden.',
  cta: 'Open the example',
}

/* ══════════ FILE CONTENTS ══════════ */
export const heroFile = `## 0. How to use this file

You are a coding agent working inside a project
you have not seen before. This file describes a
feature completely, but it does not know this
project. Your job is to find out how it works,
then fit the feature into it.

@@Do these in order. Do not skip step 1.@@

## 1. Analyse the project first

| Find out            | Where to look          |
| Framework           | package.json           |
| Language            | tsconfig.json          |
| Database and ORM    | schema.prisma, drizzle |
| Existing components | components/ui, src/    |
| Auth                | next-auth, Clerk, …    |

@@Then stop and tell the user what you found.@@

## 2. What you are building

A checkout page that takes a payment, stores the
result, and handles success, failure and webhook
confirmation.

## 3. Do not touch

- The auth setup and session helper
- Any middleware file
- Existing database migrations
- The root layout or app shell

## 4. Reuse, do not recreate

Button · Input · Card · Form · Alert
The database client. The auth helper.

## 5. Data

Add one Payment table:
id · orderId · amount · status · createdAt

@@amount is an integer in the smallest unit.@@`

export const analyseFile = `## 1. Analyse the project first

Find each of these and note the answer.

| Find out            | Where to look                          |
|---------------------|----------------------------------------|
| Framework           | package.json dependencies              |
| Language            | Is there a tsconfig.json?              |
| Package manager     | Which lockfile exists                  |
| Routing style       | app/ folder, pages/, or a server file  |
| Database and ORM    | schema.prisma, drizzle.config, …       |
| Styling             | tailwind.config, CSS modules, …        |
| Existing components | components/ui, components, src/        |
| Auth                | next-auth, Clerk, a custom helper      |

@@Then stop and tell the user, in about six lines:@@

@@> I found: [framework], [language], [database],@@
@@> [styling], [auth]. Code lives in [folder].@@
@@> You already have: [components].@@
@@> I will follow these conventions. Building now.@@`

export const modalFile = `## 0. How to use this file

You are a coding agent working inside a project you have not seen before.
This file describes a feature completely, but it does not know this project.
Your job is to find out how this project works, then fit the feature into it.

@@Do these in order. Do not skip step 1.@@

  1. Read this whole file.
  2. Do the analysis in section 1. Write no code yet.
  3. Tell the user what you found, in a short list.
  4. Build the feature using sections 3 to 12.
  5. Run the checks in section 13 and report the result.

## 1. Analyse the project first

| Find out            | Where to look                             |
|---------------------|-------------------------------------------|
| Framework           | package.json dependencies                 |
| Language            | Is there a tsconfig.json? Is strict on?   |
| Package manager     | Which lockfile exists                     |
| Routing style       | app/ folder, pages/, or a server file     |
| Database and ORM    | schema.prisma, drizzle.config, entities   |
| Styling             | tailwind.config, CSS modules, plain CSS   |
| Existing components | components/ui, components, src/components |
| Auth                | next-auth, Clerk, or a custom helper      |

@@Then stop and tell the user what you found.@@

## 3. Do not touch

- The auth setup and session helper
- Any middleware file
- Existing database migrations
- The root layout or app shell
- The real .env file

## 5. Data

| Field   | Type    | Notes                                     |
|---------|---------|-------------------------------------------|
| id      | string  | Use this project's ID style               |
| orderId | string  | Links to the existing order               |
| amount  | integer | In the smallest unit. Never a float.      |
| status  | enum    | CREATED · AUTHORIZED · CAPTURED · FAILED  |

@@How to add it@@

| If this project uses | Do this                                     |
|----------------------|---------------------------------------------|
| Prisma               | Add the model, then prisma migrate dev      |
| Drizzle              | Add the table, then drizzle-kit generate    |
| TypeORM              | Create an entity, then generate a migration |
| Mongoose             | Create a schema and model file              |
| Raw SQL              | Add a migration to the existing folder      |

## 11. Security

- Secrets are server only. Never import them into browser code.
- Verify the payment signature on the server.
- Verify the webhook signature against the raw body, before parsing.
- Compare signatures with a timing-safe comparison, not ===.
- Never take the amount from the browser. Read it from the database.

## 13. Check your work

Run this project's own commands, then check by hand:

  [ ] The checkout screen loads for a signed-in user
  [ ] Loading someone else's order returns 403
  [ ] A simulated webhook moves the payment to CAPTURED
  [ ] Sending the same webhook twice changes nothing
  [ ] Nothing from section 3 was modified`

/* ══════════ HOW IT WORKS ══════════ */
export const steps = [
  {
    n: '01', title: 'Find it or describe it',
    body: 'Search 200 ready blueprints. Not there? Upload a document, or type one sentence. We turn it into a full structure — screens, database, APIs, rules.',
    chips: ['Search', 'Upload .md / .pdf / .docx', 'One sentence'],
  },
  {
    n: '02', title: 'Fix it on screen',
    body: 'A live prototype appears. Click anything to edit it. Change the database fields. Or type “add UPI above the card fields”. No code exists yet, so it is instant.',
    chips: ['Theme editor', 'Component editor', 'Data & Logic', 'AI chat'],
  },
  {
    n: '03', title: 'Run it in your project',
    body: 'Download one .md file. Paste it into Claude Code. It reads your project, tells you what it found, then builds — in your conventions, reusing your components.',
    chips: ['Claude Code', 'Cursor', 'Windsurf', 'Any coding AI'],
  },
]

/* ══════════ OUTCOMES TICKER ══════════ */
export const outcomes = [
  { status: 'Worked',       title: 'Razorpay checkout',        stack: 'Next.js · Prisma',   quote: '“Six files, zero manual fixes.”' },
  { status: 'Worked',       title: 'Login + OTP',              stack: 'Vite · Drizzle',     quote: '“Nothing to fix. First run.”' },
  { status: 'Needed fixes', title: 'Report builder',           stack: 'NestJS · raw SQL',   quote: '“Two imports to correct, otherwise clean.”' },
  { status: 'Worked',       title: 'Admin table with filters', stack: 'Nuxt · Prisma',      quote: '“Matched our existing components.”' },
  { status: 'Worked',       title: 'File upload to S3',        stack: 'Express · Mongoose', quote: '“Handled the retry case I forgot.”' },
  { status: 'Worked',       title: 'Stripe subscriptions',     stack: 'Remix · Drizzle',    quote: '“The cancel flow alone saved a day.”' },
  { status: 'Needed fixes', title: 'Multi-tenant switcher',    stack: 'Astro · Prisma',     quote: '“Our row-level rules needed a tweak.”' },
]

/* ══════════ BEFORE / AFTER ══════════ */
export const compare = {
  bad: [
    'You describe what you remember — the happy path',
    'Validation? Usually skipped',
    'Security? Next sprint',
    'Edge cases? After it ships',
    'It quietly rewrites your auth file',
    'It invents a folder structure you do not use',
    '“Done” means the AI said so',
  ],
  good: [
    'Every screen, field and endpoint, filled in',
    'Validation for every field, with the message',
    'Security rules, per endpoint',
    'Edge cases, written down before they happen',
    'A do-not-touch list it must obey',
    'Reuse-what-exists, before creating anything',
    'Checks that prove it actually worked',
  ],
}

/* ══════════ PILLARS ══════════ */
export const pillarLibrary = {
  chips: ['Auth', 'Payments', 'Dashboards', 'CRUD', 'Uploads', 'Notifications', 'Search', 'Billing', '+16 more'],
  benefits: [
    'Fork any blueprint into your own workspace',
    'Ranked by whether the code actually built and passed tests',
    'Every version keeps its own success rate',
    'Private org libraries on Team plans',
  ],
}

export const pillarStudio = {
  chips: ['Click to edit', 'Drag to reorder', 'Theme tokens', 'Undo / redo', 'Branching versions'],
  benefits: [
    'Click any element to edit it — no code, no waiting',
    'A Data & Logic tab for tables, endpoints, rules and validation',
    'Plain-language editing: “add UPI above the card fields”',
    'Full version history — restore anything, lose nothing',
  ],
}

/* ══════════ FILE ANATOMY — the 15 sections ══════════ */
export const anatomy = [
  { n: '0',  name: 'How to use this file',     by: 'fixed',    desc: 'Ordering rules for the agent. Do not skip step 1.' },
  { n: '1',  name: 'Analyse the project first', by: 'fixed',   desc: 'A checklist of what to detect and where to look, then report back.' },
  { n: '2',  name: 'What you are building',    by: 'ai',       desc: 'Two or three sentences. The only model-written section.' },
  { n: '3',  name: 'Do not touch',             by: 'template', desc: 'Auth, middleware, old migrations, the app shell, the real .env.' },
  { n: '4',  name: 'Reuse, do not recreate',   by: 'template', desc: 'Generic component names the agent maps to what it found.' },
  { n: '5',  name: 'Data',                     by: 'template', desc: 'A field table, plus how to add it in each ORM.' },
  { n: '6',  name: 'API',                      by: 'template', desc: 'Method, auth, request, response, error codes.' },
  { n: '7',  name: 'Screens',                  by: 'template', desc: 'Component tree and behaviour, framework-neutral.' },
  { n: '8',  name: 'Styling',                  by: 'template', desc: 'Intent only. Never a hex value. Use this project’s theme.' },
  { n: '9',  name: 'Rules',                    by: 'template', desc: 'Numbered business rules, in the order they apply.' },
  { n: '10', name: 'Validation',               by: 'template', desc: 'Field, rule, and the exact error message.' },
  { n: '11', name: 'Security',                 by: 'template', desc: 'Hard requirements plus environment variable names.' },
  { n: '12', name: 'Edge cases',               by: 'template', desc: 'What should happen when things go wrong.' },
  { n: '13', name: 'Check your work',          by: 'template', desc: 'Commands from the project’s own scripts, plus a checklist.' },
  { n: '14', name: 'When you are done',        by: 'fixed',    desc: 'What to report back to the user.' },
]

export const anatomyLegend = [
  { key: 'fixed',    label: 'Fixed text',   note: 'Identical in every file' },
  { key: 'template', label: 'Templated',    note: 'Rendered from your model' },
  { key: 'ai',       label: 'Model-written', note: 'One section. ~$0.008' },
]

/* ══════════ PERSONAS ══════════ */
export const personas = [
  {
    icon: 'solo', title: 'Solo developers',
    lead: 'You are the whole team. Every hour re-explaining your stack is an hour not shipping.',
    points: [
      'Stop retyping your stack on every feature',
      'Start from something that worked for 60 other people',
      'The do-not-touch list protects code you cannot afford to break',
    ],
    quote: 'The blueprint had the webhook retry case I would have shipped without.',
  },
  {
    icon: 'team', title: 'Product teams',
    lead: 'The handoff document goes stale the day it is written. The prototype does not.',
    points: [
      'Designer, PM and engineer edit the same living object',
      'Data & Logic tab means PMs review the rules, not just the pixels',
      'Version history shows exactly what changed and who changed it',
    ],
    quote: 'Our PM caught a wrong business rule before a line of code existed.',
  },
  {
    icon: 'agency', title: 'Agencies',
    lead: 'Ten clients, ten stacks, one feature you have already built nine times.',
    points: [
      'Build a feature once, ship it to every client',
      'Each client gets it in their own framework and conventions',
      'No spec rewriting between projects',
    ],
    quote: 'Same checkout blueprint went into a Next.js and a Nuxt project the same week.',
  },
  {
    icon: 'platform', title: 'Platform teams',
    lead: 'Every squad builds auth slightly differently. That is the whole problem.',
    points: [
      'Publish approved internal blueprints',
      'Every squad ships auth, uploads and audit logs the same way',
      'Approvals and audit log on Team plans',
    ],
    quote: 'One approved upload blueprint replaced four slightly different ones.',
  },
]

/* ══════════ STACKS — 8 tabs ══════════ */
export const stacks = [
  {
    id: 'next', label: 'Next.js',
    head: 'Add a Payment table with these fields:',
    fields: 'id · orderId · amount · status · createdAt',
    cols: ['If this project uses', 'Do this'],
    rows: [
      ['Prisma',   'schema.prisma → prisma migrate dev'],
      ['Drizzle',  'schema file → drizzle-kit generate'],
      ['TypeORM',  'entity class → generate a migration'],
      ['Mongoose', 'schema and model file'],
      ['Raw SQL',  'a migration in the existing folder'],
    ],
    detail: [
      ['Routes',     'app/api/**/route.ts — or pages/api if that is what it finds'],
      ['Components', 'Follows whatever components/ convention exists'],
      ['Env prefix', 'NEXT_PUBLIC_'],
      ['Auth',       'Detects next-auth, Clerk, Supabase or a custom helper'],
    ],
    note: 'App Router and Pages Router are both detected. The file never assumes which.',
  },
  {
    id: 'vite', label: 'Vite',
    head: 'Same feature. Same file. Different mapping row.',
    cols: ['Detected', 'What the agent does'],
    rows: [
      ['Vite + React', 'Routes handled by your router; API calls to your own backend'],
      ['Drizzle',      'schema file → drizzle-kit generate'],
      ['Env prefix',   'VITE_'],
      ['Styling',      'Whatever tailwind.config or CSS modules it finds'],
    ],
    detail: [
      ['No server?', 'The file says so and asks before inventing one'],
      ['Router',     'React Router, TanStack Router — read, not assumed'],
    ],
    note: 'The file does not assume a backend exists. If none does, it stops and asks.',
  },
  {
    id: 'nuxt', label: 'Nuxt',
    head: 'Same feature. Same file. Different mapping row.',
    cols: ['Detected', 'What the agent does'],
    rows: [
      ['Nuxt 3',     'API routes in server/api/'],
      ['Prisma',     'schema.prisma → prisma migrate dev'],
      ['Components', 'Auto-imported from components/'],
      ['Env prefix', 'NUXT_PUBLIC_'],
    ],
    detail: [
      ['Templates', 'Vue single-file components, not JSX'],
      ['State',     'Pinia if present, composables otherwise'],
    ],
    note: 'The component tree in the file is framework-neutral, so it maps cleanly to Vue.',
  },
  {
    id: 'remix', label: 'Remix',
    head: 'Same feature. Same file. Different mapping row.',
    cols: ['Detected', 'What the agent does'],
    rows: [
      ['Remix',    'Loaders and actions, not API routes'],
      ['Prisma',   'schema.prisma → prisma migrate dev'],
      ['Forms',    'Native form posts to actions where that fits'],
      ['Sessions', 'The existing session storage, never a new one'],
    ],
    detail: [
      ['Data flow', 'Server-first. The file adapts its API section to loaders'],
    ],
    note: 'The API section becomes loaders and actions instead of endpoints.',
  },
  {
    id: 'astro', label: 'Astro',
    head: 'Same feature. Same file. Different mapping row.',
    cols: ['Detected', 'What the agent does'],
    rows: [
      ['Astro',      'API routes in src/pages/api/'],
      ['Islands',    'Interactive parts only, with the existing client directive'],
      ['Drizzle',    'schema file → drizzle-kit generate'],
      ['Env prefix', 'PUBLIC_'],
    ],
    detail: [
      ['Framework', 'Uses whichever UI framework the islands already use'],
    ],
    note: 'Static by default. The agent only hydrates what actually needs it.',
  },
  {
    id: 'express', label: 'Express',
    head: 'Backend only? The UI sections are skipped.',
    cols: ['Detected', 'What the agent does'],
    rows: [
      ['Express',     'A router module, mounted where the others are'],
      ['Mongoose',    'schema and model file'],
      ['Validation',  'Whatever it finds — Zod, Joi, or manual checks'],
      ['No frontend', 'Sections 7 and 8 reported as not applicable'],
    ],
    detail: [
      ['Middleware', 'Existing auth middleware is reused, never replaced'],
    ],
    note: 'The agent says which sections it skipped and why. It does not silently drop them.',
  },
  {
    id: 'nest', label: 'NestJS',
    head: 'Same feature. Same file. Different mapping row.',
    cols: ['Detected', 'What the agent does'],
    rows: [
      ['NestJS',     'Module, controller and service, following the existing pattern'],
      ['TypeORM',    'entity class → generate a migration'],
      ['Validation', 'class-validator DTOs if present'],
      ['Raw SQL',    'a migration in the existing folder'],
    ],
    detail: [
      ['Decorators', 'Read from existing modules, not assumed'],
      ['Guards',     'The existing auth guard is reused'],
    ],
    note: 'Decorator conventions are read from the existing modules, not assumed.',
  },
  {
    id: 'else', label: 'Something else',
    head: 'Not on the list? This is the fallback, verbatim:',
    terminal: {
      bar: 'AI_Implementation.md · §1 fallback',
      body: `No mapping row matches this project.

@@→@@ Inspect the project yourself and confirm:
  framework, router style, ORM, database,
  styling system, and folder convention.

@@→@@ Then follow whatever convention this
  project already uses. Do not introduce a
  new pattern.

@@→@@ Tell the user what you found and what
  you assumed.`,
    },
    note: 'It still works. It is just less precise, and it says so rather than pretending.',
  },
]

export const supportList = 'Prisma · Drizzle · TypeORM · Mongoose · raw SQL · Tailwind · CSS Modules · styled-components · Zod · Yup · Joi · NextAuth · Clerk · Supabase · npm · pnpm · yarn · bun'

/* ══════════ BLUEPRINTS ══════════ */
export const blueprints = [
  { tag: 'Payments',  version: 'v7',  title: 'Razorpay checkout',        desc: 'Card and UPI, webhook confirmation, retry-safe.',  rate: 94, projects: 61,  updated: '2d ago' },
  { tag: 'Auth',      version: 'v12', title: 'Login + OTP',              desc: 'Email, phone and magic link, with rate limiting.',  rate: 97, projects: 340, updated: '1w ago' },
  { tag: 'Admin',     version: 'v4',  title: 'Admin table with filters', desc: 'Server-side sort, filter and pagination.',          rate: 92, projects: 128, updated: '3d ago' },
  { tag: 'Uploads',   version: 'v5',  title: 'File upload to S3',        desc: 'Presigned URLs, progress, virus-scan hook.',        rate: 90, projects: 96,  updated: '5d ago' },
  { tag: 'Billing',   version: 'v9',  title: 'Stripe subscriptions',     desc: 'Plans, trials, webhooks, and the cancel flow.',     rate: 93, projects: 214, updated: '1d ago' },
  { tag: 'Comms',     version: 'v3',  title: 'Notification centre',      desc: 'In-app, email and digest, with read state.',        rate: 89, projects: 74,  updated: '2w ago' },
  { tag: 'Search',    version: 'v6',  title: 'Search with filters',      desc: 'Debounced query, facets, and URL state.',           rate: 91, projects: 118, updated: '4d ago' },
  { tag: 'Onboard',   version: 'v8',  title: 'Onboarding wizard',        desc: 'Multi-step, resumable, with progress saved.',       rate: 95, projects: 152, updated: '6d ago' },
  { tag: 'Teams',     version: 'v5',  title: 'Invite & roles',           desc: 'Invitations, role matrix, and seat limits.',        rate: 88, projects: 83,  updated: '1w ago' },
  { tag: 'Data',      version: 'v2',  title: 'CSV import & export',      desc: 'Column mapping, validation, and an error report.',  rate: 87, projects: 59,  updated: '3w ago' },
]

/* ══════════ DIFFERENTIATORS ══════════ */
export const differentiators = [
  {
    icon: 'shield', title: 'We never read your code',
    body: 'No scanner. No GitHub app. No repository access. Your own AI does all the project analysis, on your machine, under your account.',
  },
  {
    icon: 'anatomy', title: 'Nothing is left out',
    body: 'Validation, security, edge cases, a do-not-touch list and acceptance checks are in every file — not just the parts you remembered to type.',
  },
  {
    icon: 'stack', title: 'One file, every stack',
    body: 'The file describes what to build, then gives a lookup table for how. Adding a framework is a data change, not a release.',
  },
  {
    icon: 'chart', title: 'Ranked on real outcomes',
    body: 'Every percentage comes from someone answering “did it work?” after they ran it. Not downloads. Not stars. Not us.',
  },
]

export const pullQuote = {
  text: 'Most AI failures are not wrong code. They are correct code in the wrong place.',
  sub: 'That is why section 3 of every file is a list of things the agent must not touch — and why section 1 makes it look before it types.',
}

/* ══════════ CALCULATOR ══════════ */
export const calc = {
  perFeature: 0.27,
  perReuse: 0.04,
  planPrice: 29,
  hoursSavedPerFeature: 3.5,
  defaults: { features: 10, reuseRate: 60, devs: 3, rate: 60 },
}

/* ══════════ COST BREAKDOWN ══════════ */
export const costRows = [
  { label: 'Understand the document',    value: '$0.04' },
  { label: 'Thirty edits in the studio', value: '$0.22' },
  { label: 'Generate the file',          value: '$0.01' },
  { label: 'Reused from the library',    value: '$0.04', sep: true },
  { label: 'Reading your codebase',      value: '—', amber: true, sub: 'your AI does that, on your own bill' },
]

/* ══════════ FAQ ══════════ */
export const faqs = [
  { q: 'Does FeatureOS write the code?',
    a: 'No. It writes the instructions. Your own AI — Claude Code, Cursor, or anything that can read a file and edit a project — writes the code. We produce one .md file and nothing else.' },
  { q: 'Do I have to connect my repository?',
    a: 'No. There is nothing to connect. No scanner, no GitHub app, no token. You download a text file and everything after that happens on your machine.' },
  { q: 'What if the AI reads my project wrong?',
    a: 'Section 1 of the file forces it to report what it found before writing any code. You see “I found Next.js, Prisma, Tailwind…” and can stop it if that is wrong. A human who knows the answer checks it — which is more reliable than a scanner checking itself.' },
  { q: 'My stack is not in your list. Does it still work?',
    a: 'Yes, with less precision. The file falls back to “follow whatever convention this project already uses” and says so plainly rather than guessing. Adding a stack to the mapping tables is a data change, so it takes hours, not a release cycle.' },
  { q: 'Why is the file 300+ lines?',
    a: 'Because it is written for a machine that acts on it immediately and cannot ask a follow-up question. Every gap becomes a guess. If a file goes past 600 lines we split the feature into two blueprints instead.' },
  { q: 'Can I edit the file after downloading it?',
    a: 'Yes. It is plain markdown. It is yours. Edit it, commit it, share it, or keep it as documentation of what was built.' },
  { q: 'Where do the success percentages come from?',
    a: 'From people clicking “did it work?” after they ran a blueprint. Worked, needed fixes, or did not work. Nothing is public until at least one person reports a real outcome.' },
  { q: 'What does it actually cost to run?',
    a: 'About $0.27 in AI for a brand-new feature and about $0.04 for one reused from the library. Your own AI’s cost of running the file is separate and depends on your plan.' },
]

/* ══════════ STATS ══════════ */
export const stats = [
  { to: 200,   label: 'ready-made features' },
  { to: 12400, label: 'files run in real projects' },
  { to: 94,    label: 'built clean on the first run', suffix: '%' },
  { to: 8,     label: 'framework families mapped' },
]

export const badges = [
  { title: 'No repository access', sub: 'Nothing to connect, ever' },
  { title: 'No training on your data', sub: 'Your documents stay yours' },
  { title: 'Delete anything, anytime', sub: 'One click, no support ticket' },
]

/* ══════════ FOOTER — 6 columns ══════════ */
export const footer = [
  { title: 'Product',   links: ['The Studio', 'The File', 'File anatomy', 'Supported stacks', 'Cost calculator', 'Pricing'] },
  { title: 'Library',   links: ['Auth & accounts', 'Payments', 'Dashboards', 'CRUD & admin', 'Uploads', 'Notifications', 'Browse all 200'] },
  { title: 'Resources', links: ['Documentation', 'Example file', 'Changelog', 'Status', 'FAQ'] },
  { title: 'Compare',   links: ['vs. plain chat', 'vs. code generators', 'vs. boilerplates', 'vs. internal templates'] },
  { title: 'Company',   links: ['About', 'Blog', 'Careers', 'Contact', 'Press kit'] },
]
