/**
 * Technical walkthrough of know-b4-you-sign. Written from the code itself
 * (service/app, service/evals, docs/adr) in December 2026. If the code changes,
 * change this file: it doubles as revision notes.

 * Scores come from evals.json and the demo from demo.json, both made by the app.
 */
import evals from './evals.json'

export const scores = evals

/** Address of the public app. Leave empty to hide the "Try it live" buttons. */
export const liveUrl = ''

export const summary = [
  'Contracts are long and hard to read. This app reads one for you, explains it in simple words, and points to the parts that could cost you money or rights.',
  'It does not tell you whether to sign. Think of a smoke alarm: it shows you where to look.',
]

/** One scene per step of the guided demo. `tool` explains the technology simply. */
export const scenes = [
  {
    id: 'paste', title: 'You give it a contract',
    simple: 'You paste the text and press Analyze. A small check makes sure it is not empty or too long.',
    tools: [
      { name: 'Next.js', is: 'A toolkit for building websites. It makes the page you type into.' },
      { name: 'FastAPI', is: 'A toolkit for building the hidden part of an app, in Python. It receives the contract and runs every step after this.' },
    ],
    result: 'Bad input is refused before anything costs money.',
  },
  {
    id: 'numbers', title: 'Words become numbers',
    simple: 'Computers compare numbers, not meaning. So the text is turned into a long list of numbers, like a map position. Texts about similar things land close together.',
    tools: [{ name: 'Cloudflare Workers AI', is: 'A service that runs AI models for you. Here it runs bge-m3, a model that turns text into 1,024 numbers.' }],
    result: 'The contract now has a position that can be compared with others.',
  },
  {
    id: 'search', title: 'It finds the right guides',
    simple: 'I wrote 21 short guides about common contract rules. Like a good librarian, the database picks the 6 whose position is closest to your contract.',
    tools: [{ name: 'Postgres with pgvector', is: 'Postgres is a database, a very organised store. pgvector is an add-on that lets it search by meaning.' }],
    result: 'The AI gets trusted notes to work from. This idea is called RAG, retrieval-augmented generation.',
  },
  {
    id: 'write', title: 'AI writes the explanation',
    simple: 'The AI reads the contract together with the 6 guides. It must fill in a fixed form: what the part means, why it matters, and what you could ask.',
    tools: [{ name: 'Claude', is: 'An AI model made by Anthropic that reads and writes text. I use Haiku, a small, fast and cheap version.' }],
    result: 'Each worrying part gets a colour. Red matters most, then amber, then green.',
  },
  {
    id: 'check', title: 'The app checks the AI',
    simple: 'An AI can make things up. So ordinary code looks for every quote in your contract, word for word. These checks are running in your browser now.',
    tools: [{ name: 'Python', is: 'A programming language. A few lines of it compare each quote with the contract. No AI is involved.' }],
    result: 'You can see which quotes are real.',
  },
]

/** Every technology in one place: what it is, and what it gives this project. */
export const tools = [
  { name: 'Next.js', is: 'Builds the web page', gives: 'A page to paste a contract into. It also keeps secret keys away from the browser.' },
  { name: 'FastAPI', is: 'Runs the hidden Python part', gives: 'Checks the input and runs each step in order.' },
  { name: 'Cloudflare Workers AI', is: 'Turns text into numbers', gives: 'Lets the app search by meaning, within a free daily allowance.' },
  { name: 'Postgres and pgvector', is: 'Stores and searches the guides', gives: 'The 6 guides that best match the contract.' },
  { name: 'Claude', is: 'Reads and writes text', gives: 'The simple explanation, the flags and the questions to ask.' },
  { name: 'Pydantic', is: 'Checks the shape of data', gives: 'Rejects an AI answer with missing or wrong fields, then tries once more.' },
  { name: 'Evaluation suite', is: 'An exam for the app', gives: 'Scores that show whether a change made it better or worse.' },
]

/** Sample sentence from the project's own test set (lease_late_entry_deposit). */
export const quoteDemo = {
  contract:
    'The security deposit of $3,000 is non-refundable and will be retained by the Landlord under all circumstances. The Landlord may enter the premises at any time and without prior notice to the Tenant.',
  quotes: [
    { label: 'Exact words', text: 'The Landlord may enter the premises at any time' },
    { label: 'Different spacing', text: 'The Landlord  may enter\nthe premises   at any time' },
    { label: 'Paraphrased', text: 'The Landlord can enter the property whenever they want' },
  ],
}

export const percent = (n) => `${Math.round(n * 100)}%`

export const evaluation = {
  intro: `I made an exam for the app. I wrote ${evals.documents} short contracts and hid ${evals.planted_clauses / evals.runs} risky rules in them. One contract has nothing risky, to see if the app worries for no reason. Because I hid the risks, I know the right answers. The AI does not answer the same way every time, so the app took the exam ${evals.runs} times and these are the combined results.`,
  rows: [
    { name: 'Recall', asks: 'Of the hidden risks, how many did it catch?', score: percent(evals.recall), floor: '90%' },
    { name: 'Precision', asks: 'When it raised an alarm, how often was it right?', score: percent(evals.precision), floor: '85%' },
    { name: 'Retrieval recall', asks: 'Did the search find the right guide?', score: percent(evals.retrieval_recall), floor: '90%' },
    { name: 'Explanation quality', asks: 'Is the explanation clear and correct? A stronger AI, Claude Sonnet, gives marks out of 5.', score: evals.judge_average.toFixed(1), floor: '4.0' },
  ],
  note: `If any score drops below its pass mark, the whole exam fails, so I know a change made the app worse. ${evals.documents} contracts is a small exam, so treat the scores as a guide, not proof.`,
}

export const decisions = [
  { choice: 'pgvector', over: 'a separate vector database', why: 'Postgres already held the data. With 21 guides, one database is simpler to run, and exact search is fast enough.' },
  { choice: 'RAG', over: 'fine-tuning', why: 'I can fix a guide by editing text and reloading it. It costs far less, and each flag can name its source.' },
  { choice: 'Claude Haiku', over: 'a larger model', why: 'The schema limits the task, so cost matters more than extra ability. The stronger Sonnet is used only to grade.' },
  { choice: 'One chunk per guide', over: 'overlapping 60-word windows', why: 'I compared two ways of splitting text with two embedding models, using 18 test questions. The right guide was always in the top 4, so splitting made no difference. bge-m3 put it first every time, so I kept the simpler split and that model.' },
  { choice: 'Cloudflare Workers AI', over: 'Amazon Bedrock', why: 'I started on Bedrock. Embeddings were the only reason to keep an AWS account, and Cloudflare has a free daily allowance. I had to embed every guide again, because vectors from different models cannot be compared.' },
  { choice: 'A Python service', over: 'keeping it all in Next.js', why: 'Retrieval and evaluation tools are strongest in Python, and async FastAPI suits slow model calls.' },
]

export const improvements = [
  { title: 'Search clause by clause', text: 'The whole contract becomes one vector today, so a long contract with many topics gives a blurred match. Embedding each section would be sharper. The exam points here too: every risk it missed was one where the search did not bring back the right guide.' },
  { title: 'Say when guides are missing', text: 'If the search fails, the analysis still runs, but without guides. The reader should be told, and today they are not.' },
  { title: 'Make a bigger exam', text: 'Fifteen contracts, all written by me, is a small set. Real contracts with answers checked by a lawyer would be a stronger test.' },
  { title: 'Run the exam on every change', text: 'A GitHub Actions workflow is written for this, but it is not switched on yet.' },
]

export const questions = [
  { q: 'Explain the project in one minute.', a: 'People sign contracts they do not fully understand. My app explains a contract in plain English and flags risky clauses by severity. A Next.js front end calls a FastAPI service. The service finds relevant clause guides with pgvector, gives them to Claude with the contract, and forces the reply into a schema. Then it checks every quote and citation in code. I measure quality with 15 test contracts that contain planted risks.' },
  { q: 'Why did you move from Amazon Bedrock to Cloudflare?', a: 'Embeddings were the only thing I used AWS for, so an account, permissions and billing were a lot for one small call. Cloudflare hosts open models with a free daily allowance. The change stayed inside one module. The important part was embedding all the guides again and rerunning the evaluations, because old vectors and old scores do not apply to a new model.' },
  { q: 'How do you handle hallucinations?', a: 'I assume they will happen and check in code. A quote must match the contract word for word, ignoring only spacing. The model can cite only the guides it was given, and unknown citations are dropped. The prompt also tells it to mark uncertain clauses amber and say why. This proves a quote is real. It does not prove the explanation is right, which is why I also run evaluations.' },
  { q: 'Why RAG when the model already knows contract law?', a: 'For control and sources. I can read and edit the guides, and each flag can show which guide supports it. It also keeps the prompt small, because only the 6 closest guides are sent.' },
  { q: 'What is the difference between precision and recall here?', a: 'Recall asks how many planted clauses we caught, so low recall means missed risks. Precision asks how many flags were right, so low precision means false alarms. Either one alone is easy to cheat: flag everything, or flag almost nothing. F1 is high only when both are high.' },
  { q: 'How do you decide that a flag matches a planted clause?', a: 'I compare the guide keys cited by red and amber flags with the expected keys. It is simple and needs no extra model call. The weakness is that a correct flag with the wrong citation counts as a miss.' },
  { q: 'What happens when something fails?', a: 'If retrieval fails, the analysis continues without citations. If the model returns invalid JSON, it retries once and then returns a clear 502 error. If the database write fails, the reader still gets the result and the error is logged.' },
  { q: 'What changes if the library grows from 21 guides to a million?', a: 'Exact search compares every row, so I would add an HNSW index in pgvector. It is approximate, so I would measure retrieval recall again. I would also filter by contract type before searching.' },
  { q: 'Can you trust a model to grade another model?', a: 'Only as a signal. The judge is a stronger model with a written 1 to 5 rubric, and it gives a reason for each score. Scores still move between runs, so its floor is set well below the usual result.' },
]
