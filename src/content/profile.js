/**
 * @typedef {Object} ContactLink
 * @property {string} label   Visible label (e.g. "LinkedIn")
 * @property {string} href    URL or mailto:. Use [[PLACEHOLDER]] until known.
 * @property {string} handle  Short display handle (e.g. "@divyanshrana")
 */

/**
 * @typedef {Object} Profile
 * @property {string} name
 * @property {string} positioning   One-line headline statement.
 * @property {string} approach       The "mindful engineer" subtext.
 * @property {string} openToRoles    Quiet availability line.
 * @property {ContactLink[]} contacts
 */

/** @type {Profile} */
export const profile = {
  name: 'Divyansh Rana',
  positioning:
    'I build event-driven backend systems and AI applications with calm, deliberate precision.',
  approach:
    'A mindful approach to engineering: small, well-reasoned decisions that compound. Currently going deep on AI engineering — LLM applications, RAG, and embeddings.',
  openToRoles: 'open to senior backend / ai engineering roles',
  contacts: [
    { label: 'LinkedIn', href: '[[LINKEDIN_URL]]', handle: '[[LINKEDIN_HANDLE]]' },
    { label: 'GitHub', href: '[[GITHUB_URL]]', handle: '[[GITHUB_HANDLE]]' },
    { label: 'Email', href: 'mailto:[[EMAIL]]', handle: '[[EMAIL]]' },
    { label: 'Blog', href: '[[BLOG_URL]]', handle: 'mindful-engineer.in' },
  ],
}
