/**
 * @typedef {Object} EducationItem
 * @property {string} degree
 * @property {string} school
 * @property {string} years
 */

/**
 * @typedef {Object} About
 * @property {string[]} paragraphs   Bio, in reading order.
 * @property {EducationItem[]} education
 * @property {string} focus          Current learning focus, one line.
 */

/** @type {About} */
export const about = {
  paragraphs: [
    'I have about 5.5 years of experience building backend systems, since 2020 — mostly microservices and event-driven architecture, with the operational side (observability, debugging production, keeping costs sane) that comes with running them.',
    'I am a Senior Software Engineer II at Delivery Solutions (a UPS company), working remotely on event-driven services on AWS. I came to software from mechanical engineering, which is partly why I care about how systems fit together rather than just whether a feature works.',
    'Right now I am going deep on AI engineering: LLM application development, RAG, embeddings, and vector databases. The "mindful engineer" idea is the throughline — understand the problem before reaching for the tool, and prefer the simplest design that holds up under load.',
  ],
  education: [
    {
      degree: 'B.Tech, Mechanical Engineering',
      school: 'IIT Kanpur',
      years: '2015–2019',
    },
  ],
  focus: 'AI engineering — LLM applications, RAG, embeddings, vector databases (pgvector)',
}
