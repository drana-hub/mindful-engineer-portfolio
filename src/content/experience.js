/**
 * @typedef {Object} ExperienceItem
 * @property {string} company
 * @property {string} title       Use [[ROLE_TITLE]] until confirmed.
 * @property {string} dates       Use [[ROLE_DATES]] until confirmed.
 *
 * Any field or bullet that still contains [[...]] is hidden on the live site.
 * @property {string} location
 * @property {string[]} bullets   Impact numbers stay as [[METRIC]] until confirmed.
 */

/** @type {ExperienceItem[]} */
export const experience = [
  {
    company: 'Delivery Solutions (a UPS company)',
    title: 'Senior Software Engineer II',
    dates: 'Nov 2023 — Present',
    location: 'Remote',
    bullets: [
      'Build and operate event-driven microservices on AWS (Lambda, API Gateway, EventBridge, DynamoDB) powering order and fulfilment workflows.',
      'Own observability across services using New Relic, Elastic Kibana, and Graylog to cut time-to-diagnosis for production issues.',
      'Improved [[METRIC]] for [[AREA]] — e.g. latency, throughput, or cost. (Replace with a concrete number you can stand behind.)',
    ],
  },
  {
    company: 'Deltatech Gaming',
    title: '[[ROLE_TITLE]]',
    dates: 'Aug 2022 — Nov 2023',
    location: '[[LOCATION]]',
    bullets: ['[[BULLETS]] — 2–3 lines on what you built and its impact.'],
  },
  {
    company: 'Contata Solutions',
    title: '[[ROLE_TITLE]]',
    dates: 'Jan 2020 — Nov 2021',
    location: '[[LOCATION]]',
    bullets: ['[[BULLETS]] — 2–3 lines on what you built and its impact.'],
  },
]
