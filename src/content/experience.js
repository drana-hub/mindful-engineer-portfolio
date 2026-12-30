/**
 * Work history, newest first. Wording and dates follow the resume: change both
 * together. `lead` is the short bold label, `text` the detail.
 *
 * @typedef {{ lead: string, text: string }} Point
 * @typedef {{ company: string, title: string, dates: string, location: string, points: Point[] }} ExperienceItem
 */

/** @type {ExperienceItem[]} */
export const experience = [
  {
    company: 'Delivery Solutions, a UPS company',
    title: 'Senior Software Engineer II',
    dates: 'Nov 2023 to now',
    location: 'Remote',
    points: [
      { lead: 'Order tracking', text: 'Led the front-end build of the core Angular components for a tracking page with millions of yearly views on more than 10 retail sites.' },
      { lead: 'Live updates', text: 'Moved from one MongoDB change stream per browser tab to one per tenant per service instance, in NestJS.' },
      { lead: 'Return rules', text: 'Fixed timeouts on a large retailer’s return rules by replacing a store lookup per scenario with one per request.' },
      { lead: 'Email unsubscribe', text: 'Built the APIs and a web app with tokenized links, and stopped security scanners from opting customers out.' },
      { lead: 'Authentication', text: 'Built order-bound JWTs with an AWS Lambda authorizer across 7 repositories, with no mobile SDK changes.' },
      { lead: 'Micro-frontends', text: 'Upgraded 5 micro-frontends, about 400 components, from Angular 15 to 22 and adapted 9 shared libraries.' },
      { lead: 'Claims and returns', text: 'Built claim filing, live claim status and a 6-step self-service returns journey with direct image uploads to S3.' },
    ],
  },
  {
    company: 'Deltatech Gaming',
    title: 'Software Engineer',
    dates: 'Aug 2022 to Oct 2023',
    location: 'Gurugram',
    points: [
      { lead: 'First NestJS service', text: 'Led the company’s first NestJS microservice from scratch to production for Adda52, an online gaming platform.' },
      { lead: 'Caching and messaging', text: 'Added Redis caching to backend services, and RabbitMQ messaging to decouple workloads.' },
      { lead: 'Production support', text: 'Diagnosed critical production issues with Kibana and Graylog, and tuned SQL queries and indexes on busy paths.' },
    ],
  },
  {
    company: 'Contata Solutions',
    title: 'System Analyst',
    dates: 'Jan 2020 to Dec 2021',
    location: 'Noida',
    points: [
      { lead: 'Backend services', text: 'Built REST APIs with Node.js and Express as a backend developer at an IT services company.' },
      { lead: 'Code quality', text: 'Took an active part in code reviews across the team.' },
    ],
  },
]
