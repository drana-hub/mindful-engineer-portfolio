/**
 * @typedef {'Live' | 'In progress' | 'Building'} ProjectStatus
 *
 * @typedef {Object} ProjectLinks
 * @property {string} [live]   Live demo URL. Use [[LIVE_URL]] until known.
 * @property {string} [repo]   Source repo URL. Use [[REPO_URL]] until known.
 *
 * @typedef {Object} Project
 * @property {string} slug          Stable id (kebab-case).
 * @property {string} title
 * @property {string} pitch         One-line pitch.
 * @property {string} problem       The problem it solves, 1–2 sentences.
 * @property {string[]} stack       Tech tags.
 * @property {ProjectStatus} status Renders as a status badge.
 * @property {ProjectLinks} links
 */

/**
 * Projects shown as cards. To add a project, append one object to this array —
 * no component changes needed. Copy the TEMPLATE at the bottom.
 *
 * @type {Project[]}
 */
export const projects = [
  {
    slug: 'know-b4-you-sign',
    title: 'know-b4-you-sign',
    pitch: 'Understand a contract before you sign it.',
    problem:
      'Paste or upload a legal document and get a plain-English summary, severity-ranked flagged clauses, and the questions worth asking before you sign.',
    stack: ['Next.js', 'TypeScript', 'Claude API'],
    status: '[[STATUS]]', // one of: 'Live' | 'In progress' | 'Building'
    links: {
      live: '[[LIVE_URL]]',
      repo: '[[REPO_URL]]',
    },
  },
  {
    slug: 'request-tracker',
    title: 'Request tracker',
    pitch: 'Live, low-cost request analytics for this domain.',
    problem:
      'Tracks visits to mindful-engineer.in with IP-based location and day/week/month counts. Event-driven and serverless: a Lambda collector writes to DynamoDB (30-day TTL) with pre-aggregated counters for cheap reads.',
    stack: ['AWS Lambda', 'DynamoDB', 'Function URL', 'React'],
    status: 'Live',
    links: {
      live: '/request-tracker',
      repo: 'https://github.com/drana-hub/mindful-engineer-portfolio',
    },
  },
  {
    slug: 'cost-tracker',
    title: 'Cost tracker',
    pitch: 'AWS spend for this project, at a glance.',
    problem:
      'A dashboard over AWS Cost Explorer showing daily and service-level spend for the resources behind this site — the observability and cost-awareness side of running serverless infrastructure.',
    stack: ['AWS Cost Explorer', 'Lambda', 'React'],
    status: 'Live',
    links: {
      live: '/cost-tracker',
      repo: 'https://github.com/drana-hub/mindful-engineer-portfolio',
    },
  },
  {
    slug: 'mindful-engineer',
    title: 'mindful-engineer.in',
    pitch: 'This site — portfolio and technical blog.',
    problem:
      'A calm, content-driven home for my work and writing, deployed on Vercel and built to be edited by appending data, not rewriting components.',
    stack: ['React', 'Vite', 'Tailwind', 'Framer Motion', 'Vercel'],
    status: 'Live',
    links: {
      live: 'https://mindful-engineer.in',
      repo: 'https://github.com/drana-hub/mindful-engineer-portfolio',
    },
  },

  // ── TEMPLATE — copy this object to add a project ────────────────────────────
  // {
  //   slug: 'my-project',
  //   title: 'My project',
  //   pitch: 'One-line pitch.',
  //   problem: 'The problem it solves, in one or two sentences.',
  //   stack: ['Tech', 'Tags', 'Here'],
  //   status: 'Building', // 'Live' | 'In progress' | 'Building'
  //   links: { live: '[[LIVE_URL]]', repo: '[[REPO_URL]]' },
  // },
]
