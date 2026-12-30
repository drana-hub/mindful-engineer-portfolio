import { useRef, useState } from 'react'
import demo from '../../content/demo.json'
import { scenes } from '../../content/contractAnalyzer'
import { verifySnippet } from './verifySnippet'

const ORDER = { red: 0, amber: 1, green: 2 }
const NAMES = { red: 'Red', amber: 'Amber', green: 'Green' }

/** Split the contract into plain text and highlighted quotes. */
function highlight(contract, flags) {
  const found = flags
    .map((f) => ({ start: contract.indexOf(f.originalSnippet), end: 0, flag: f }))
    .filter((m) => m.start >= 0)
    .map((m) => ({ ...m, end: m.start + m.flag.originalSnippet.length }))
    .sort((a, b) => a.start - b.start)
  const parts = []
  let at = 0
  for (const m of found) {
    if (m.start < at) continue // two quotes overlap: keep the first
    parts.push(contract.slice(at, m.start), <mark key={m.flag.id} data-s={m.flag.severity}>{contract.slice(m.start, m.end)}</mark>)
    at = m.end
  }
  parts.push(contract.slice(at))
  return parts
}

function Numbers({ run }) {
  const max = Math.max(...run.vector.map(Math.abs))
  return (
    <>
      <div className="bars" role="img" aria-label={`Bar chart of the first ${run.vector.length} numbers`}>
        {run.vector.map((v, i) => (
          <i key={i} data-neg={v < 0 || undefined} style={{ '--h': Math.abs(v) / max }} />
        ))}
      </div>
      <p className="mt-4"><code>{run.vector.slice(0, 5).join(', ')} …</code></p>
      <p className="mt-3 text-muted">The first {run.vector.length} of {run.vectorLength.toLocaleString('en')} numbers for this contract. Bars go up for positive numbers and down for negative ones.</p>
    </>
  )
}

function Guides({ run }) {
  const best = run.guides[0].score
  return (
    <ol className="guides">
      {run.guides.map((g) => (
        <li key={g.key}>
          <span>{g.title}</span>
          <span className="tabular-nums text-muted">{g.score.toFixed(2)}</span>
          <i style={{ width: `${(g.score / best) * 100}%` }} aria-hidden="true" />
        </li>
      ))}
      <li className="!block text-muted">A higher score means a closer match in meaning.</li>
    </ol>
  )
}

function Flags({ flags, summary }) {
  const [open, setOpen] = useState(0)
  if (flags.length === 0) return <p className="text-lg">{summary}</p>
  return (
    <ul className="flags">
      {flags.map((f, i) => (
        <li key={f.id} data-s={f.severity}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <b>{NAMES[f.severity]}</b>
            <span>{f.title}</span>
          </button>
          {open === i && (
            <div>
              <p>{f.plainEnglish}</p>
              <p><strong>You could ask:</strong> {f.suggestedQuestion}</p>
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}

function Checks({ run, flags }) {
  if (flags.length === 0) return <p className="text-lg">The AI flagged nothing here, so there are no quotes to check.</p>
  return (
    <ul className="checks">
      {flags.map((f) => {
        const ok = verifySnippet(run.contract, f.originalSnippet)
        return (
          <li key={f.id}>
            <q>{f.originalSnippet}</q>
            <strong className={ok ? 'text-good' : 'text-warm'}>{ok ? 'Found in the contract' : 'Not found word for word'}</strong>
          </li>
        )
      })}
    </ul>
  )
}

/** Replays real, recorded runs of the app one step at a time. */
export default function GuidedDemo() {
  const [runAt, setRunAt] = useState(0)
  const [at, setAt] = useState(0)
  const box = useRef(null)
  const run = demo.runs[runAt]
  const scene = scenes[at]
  const flags = [...run.result.flaggedClauses].sort((a, b) => ORDER[a.severity] - ORDER[b.severity])

  const go = (i) => {
    setAt(i)
    // On a phone the new step can start above the screen: bring it back.
    if (box.current?.getBoundingClientRect().top < 0) box.current.scrollIntoView()
  }

  return (
    <div className="demo" ref={box}>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Choose a contract">
        {demo.runs.map((r, i) => (
          <button key={r.id} type="button" className="btn btn-soft" aria-pressed={i === runAt} onClick={() => { setRunAt(i); setAt(0) }}>{r.label}</button>
        ))}
      </div>

      <div className="panel stage">
        <ol className="track">
          {scenes.map((s, i) => (
            <li key={s.id}>
              <button type="button" aria-current={i === at ? 'step' : undefined} data-done={i < at || undefined} onClick={() => go(i)}>
                <span className="n">{i + 1}</span>
                <span className="t">{s.title}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="scene" key={`${run.id}-${scene.id}`}>
          <div className="show">
            {scene.id === 'paste' && <p className="contract">{run.contract}</p>}
            {scene.id === 'numbers' && <Numbers run={run} />}
            {scene.id === 'search' && <Guides run={run} />}
            {scene.id === 'write' && (
              <>
                <p className="contract">{highlight(run.contract, flags)}</p>
                <Flags flags={flags} summary={run.result.summary} />
              </>
            )}
            {scene.id === 'check' && <Checks run={run} flags={flags} />}
          </div>
          <div className="tell" aria-live="polite">
            <h3 className="text-2xl font-semibold tracking-tight">{scene.title}</h3>
            <p className="mt-3 text-lg">{scene.simple}</p>
            <dl className="mt-6 grid gap-4">
              {scene.tools.map((t) => (
                <div key={t.name}><dt className="font-semibold">{t.name}</dt><dd className="text-muted">{t.is}</dd></div>
              ))}
            </dl>
            <p className="mt-6"><strong className="font-semibold">Result:</strong> {scene.result}</p>
            <div className="mt-auto flex gap-2.5 pt-7">
              <button type="button" className="btn btn-soft" disabled={at === 0} onClick={() => go(at - 1)}>Back</button>
              {at < scenes.length - 1
                ? <button type="button" className="btn btn-pri" onClick={() => go(at + 1)}>Next step</button>
                : <button type="button" className="btn btn-pri" onClick={() => go(0)}>Start again</button>}
            </div>
          </div>
        </div>
      </div>
      <p className="mt-4 text-[0.95rem] text-muted">These are real results, recorded on {new Date(demo.recordedOn).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}. The contracts are made up.</p>
    </div>
  )
}
