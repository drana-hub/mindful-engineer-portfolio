import { useState } from 'react'
import { useDocumentMeta } from '../../shared/useDocumentMeta'
import Sky from '../../shared/components/Sky'
import { summary, scores, liveUrl, tools, quoteDemo, evaluation, decisions, improvements, questions } from '../../content/contractAnalyzer'
import { verifySnippet } from './verifySnippet'
import GuidedDemo from './GuidedDemo'

const SECTIONS = [
  ['demo', 'Watch it work'],
  ['tools', 'The tools'],
  ['quotes', 'Catch a made-up quote'],
  ['testing', 'The exam'],
  ['decisions', 'Why these choices'],
  ['next', 'What I would improve'],
  ['questions', 'Deeper questions'],
]

const missed = scores.planted_clauses - scores.true_positives

function QuoteCheck() {
  const [quote, setQuote] = useState(quoteDemo.quotes[0].text)
  const found = verifySnippet(quoteDemo.contract, quote)
  return (
    <div className="panel grid gap-6 lg:grid-cols-2 lg:gap-10">
      <div>
        <h3 className="font-semibold">Contract</h3>
        <p className="mt-2 text-lg">{quoteDemo.contract}</p>
      </div>
      <div>
        <label htmlFor="quote" className="font-semibold">Quote from the model</label>
        <textarea id="quote" rows={3} value={quote} onChange={(e) => setQuote(e.target.value)} />
        <div className="mt-2 flex flex-wrap gap-2">
          {quoteDemo.quotes.map((q) => (
            <button key={q.label} type="button" className="btn btn-soft" aria-pressed={quote === q.text} onClick={() => setQuote(q.text)}>{q.label}</button>
          ))}
        </div>
        <p role="status" className={`verdict ${found ? 'yes' : 'no'}`}>
          {found ? 'Verified: these words are in the contract' : 'Not verified: these words are not in the contract'}
        </p>
      </div>
    </div>
  )
}

export default function ContractAnalyzerPage() {
  useDocumentMeta({
    title: 'know-b4-you-sign: how it works, by Divyansh Rana',
    description:
      'How an AI contract analyzer works: a guided demo in simple words. RAG with pgvector and Cloudflare Workers AI, structured outputs from Claude, quote checks in code, and an evaluation suite.',
  })
  const [open, setOpen] = useState(false)

  return (
    <main id="main">
      <Sky className="hero hero-short" aria-labelledby="case-title">
        <p className="text-lg font-medium">AI contract analyzer, personal project, June 2026</p>
        <h1 id="case-title" className="display display-sm mt-2">know-b4-you-sign</h1>
        <p className="lede mt-5">It explains a contract before you sign it, and checks its own quotes.</p>
      </Sky>

      <div className="wrap case">
        <nav aria-label="On this page" className="toc">
          {SECTIONS.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>

        <div className="min-w-0">
          <section aria-label="Summary">
            <div className="grid max-w-[60ch] gap-4 text-lg">{summary.map((p) => <p key={p}>{p}</p>)}</div>
            {liveUrl && <a href={liveUrl} className="btn btn-pri mt-6" target="_blank" rel="noreferrer noopener">Try it with your own text</a>}
          </section>

          <section id="demo" className="sub">
            <h2 className="title">Watch it read a contract</h2>
            <GuidedDemo />
          </section>

          <section id="tools" className="sub">
            <h2 className="title">The tools, in simple words</h2>
            <dl className="panel rows">
              {tools.map((t) => (
                <div key={t.name}>
                  <dt><strong>{t.name}</strong><span className="text-muted">{t.is}</span></dt>
                  <dd>{t.gives}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="quotes" className="sub">
            <h2 className="title">Catch a made-up quote</h2>
            <p className="intro">Pretend you are the AI and change the quote. The app ignores extra spaces, but every word must match.</p>
            <QuoteCheck />
          </section>

          <section id="testing" className="sub">
            <h2 className="title">How I know it works</h2>
            <p className="intro">{evaluation.intro}</p>
            <div className="panel mb-5">
              <div className="dots" role="img" aria-label={`${scores.true_positives} of ${scores.planted_clauses} hidden risks caught`}>
                {Array.from({ length: scores.planted_clauses }, (_, i) => <i key={i} data-miss={i >= scores.true_positives || undefined} />)}
              </div>
              <p className="mt-5 text-lg"><strong className="font-semibold">Over {scores.runs} runs it caught {scores.true_positives} of {scores.planted_clauses} hidden risks</strong>{missed > 0 ? `, missed ${missed}` : ''} and raised {scores.false_positives} false {scores.false_positives === 1 ? 'alarm' : 'alarms'}.</p>
            </div>
            <div className="panel table-wrap">
              <table>
                <thead><tr><th scope="col">Name</th><th scope="col">What it asks</th><th scope="col">Score</th><th scope="col">Pass mark</th></tr></thead>
                <tbody>
                  {evaluation.rows.map((r) => (
                    <tr key={r.name}><th scope="row">{r.name}</th><td>{r.asks}</td><td data-l="Score">{r.score}</td><td data-l="Pass mark">{r.floor}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 max-w-[64ch] text-muted">{evaluation.note}</p>
          </section>

          <section id="decisions" className="sub">
            <h2 className="title">Why these choices</h2>
            <dl className="panel rows">
              {decisions.map((d) => (
                <div key={d.choice}>
                  <dt><strong>{d.choice}</strong><span className="text-muted">instead of {d.over}</span></dt>
                  <dd>{d.why}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="next" className="sub">
            <h2 className="title">What I would improve</h2>
            <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {improvements.map((i) => (
                <li key={i.title}><h3 className="text-lg font-semibold">{i.title}</h3><p className="mt-1 text-muted">{i.text}</p></li>
              ))}
            </ul>
          </section>

          <section id="questions" className="sub">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h2 className="title !mb-0">Deeper questions</h2>
              <button type="button" className="btn btn-soft" onClick={() => setOpen(!open)}>{open ? 'Hide all answers' : 'Show all answers'}</button>
            </div>
            <div className="panel qa" key={String(open)}>
              {questions.map((x) => (
                <details key={x.q} open={open}><summary>{x.q}</summary><p>{x.a}</p></details>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
