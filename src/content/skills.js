/**
 * @typedef {Object} SkillGroup
 * @property {string} group
 * @property {string[]} items
 */

/** @type {SkillGroup[]} */
export const skills = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python (learning)'] },
  {
    group: 'Backend',
    items: ['Node.js', 'NestJS', 'Microservices', 'Event-driven architecture', 'GraphQL'],
  },
  { group: 'Frontend', items: ['Angular', 'React / Next.js'] },
  { group: 'AWS', items: ['Lambda', 'API Gateway', 'EventBridge', 'DynamoDB', 'S3'] },
  { group: 'Data & messaging', items: ['PostgreSQL', 'MongoDB', 'Redis', 'RabbitMQ'] },
  { group: 'DevOps', items: ['Docker', 'Kubernetes', 'CI/CD', 'Terraform (learning)'] },
  { group: 'Observability', items: ['New Relic', 'Elastic Kibana', 'Graylog'] },
  {
    group: 'AI engineering',
    items: ['Claude API / LLM apps', 'RAG', 'Embeddings', 'Vector databases (pgvector)'],
  },
]
