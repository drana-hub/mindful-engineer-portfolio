/**
 * Name, headline and contact links. Every detail here matches the resume.
 *
 * @typedef {{ label: string, href: string, handle: string }} ContactLink
 */
export const profile = {
  name: 'Divyansh Rana',
  role: 'Senior software engineer',
  headline:
    'I build customer-facing products for multi-tenant platforms, and AI applications that show their sources.',
  stack: 'Node.js, NestJS, Angular, TypeScript, MongoDB and AWS, for more than six years.',
  /** @type {ContactLink[]} */
  contacts: [
    { label: 'Email', href: 'mailto:divyansh.rana237@gmail.com', handle: 'divyansh.rana237@gmail.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/divyansh-rana-33b918169', handle: 'divyansh-rana' },
    { label: 'GitHub', href: 'https://github.com/drana-hub', handle: 'drana-hub' },
  ],
}
