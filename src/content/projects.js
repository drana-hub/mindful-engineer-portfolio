/**
 * Smaller projects, shown under the featured one. Append an object to add one.
 * The featured project lives in src/content/contractAnalyzer.js.
 *
 * @typedef {{ slug: string, title: string, text: string, stack: string, repo?: string }} Project
 */
const repo = 'https://github.com/drana-hub/mindful-engineer-portfolio'

/** @type {Project[]} */
export const projects = [
  {
    slug: 'site',
    title: 'This website',
    text: 'Its sky turns from night to day when you switch the theme. All text sits in small content files, separate from the design.',
    stack: 'React, Vite, Tailwind, Vercel',
    repo,
  },
]
