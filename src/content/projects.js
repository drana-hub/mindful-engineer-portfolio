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
    slug: 'mindful-engineer',
    title: 'mindful-engineer.in',
    pitch: 'This site — portfolio and technical blog.',
    problem:
      'A calm, content-driven home for my work and writing, deployed on AWS (S3 + CloudFront, Lambda) and built to be edited by appending data, not rewriting components.',
    stack: ['React', 'Vite', 'Tailwind', 'Framer Motion', 'AWS'],
    status: 'Live',
    links: {
      live: 'https://mindful-engineer.in',
      repo: '[[REPO_URL]]',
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
