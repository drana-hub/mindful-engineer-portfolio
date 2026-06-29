import { motion, useReducedMotion } from 'framer-motion'

/**
 * Signature element: a quiet event-driven systems diagram.
 * On load the edges "draw" in sequence (a signal coming online), nodes settle,
 * and one node keeps a slow heartbeat. With reduced motion it renders static.
 *
 * It is decorative, so it is hidden from assistive tech (aria-hidden).
 */

const NODES = [
  { id: 'in', x: 60, y: 200, r: 7, kind: 'source' },
  { id: 'a', x: 190, y: 96, r: 6 },
  { id: 'b', x: 190, y: 304, r: 6 },
  { id: 'c', x: 330, y: 150, r: 6 },
  { id: 'd', x: 330, y: 250, r: 6, kind: 'sink' },
]

const byId = Object.fromEntries(NODES.map((n) => [n.id, n]))

const EDGES = [
  ['in', 'a'],
  ['in', 'b'],
  ['a', 'c'],
  ['b', 'd'],
  ['a', 'b'],
  ['c', 'd'],
]

export default function SystemsDiagram({ className = '' }) {
  const reduce = useReducedMotion()

  return (
    <svg
      viewBox="0 0 390 400"
      fill="none"
      role="presentation"
      aria-hidden="true"
      className={className}
    >
      {/* faint reference grid — the "blueprint" */}
      <g stroke="var(--color-line)" strokeWidth="1" opacity="0.4">
        {[80, 160, 240, 320].map((x) => (
          <line key={`v${x}`} x1={x} y1="20" x2={x} y2="380" />
        ))}
        {[80, 160, 240, 320].map((y) => (
          <line key={`h${y}`} x1="20" y1={y} x2="370" y2={y} />
        ))}
      </g>

      {/* edges draw in on load */}
      <g stroke="var(--color-signal-dim)" strokeWidth="1.5" strokeLinecap="round">
        {EDGES.map(([from, to], i) => {
          const a = byId[from]
          const b = byId[to]
          return (
            <motion.line
              key={`${from}-${to}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 + i * 0.12, ease: 'easeInOut' }}
            />
          )
        })}
      </g>

      {/* nodes settle in after their edges */}
      {NODES.map((n, i) => {
        const isSource = n.kind === 'source'
        const isSink = n.kind === 'sink'
        const fill = isSource || isSink ? 'var(--color-signal)' : 'var(--color-ink)'
        return (
          <motion.g
            key={n.id}
            initial={reduce ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.6 + i * 0.1, ease: 'easeOut' }}
            style={{ transformOrigin: `${n.x}px ${n.y}px` }}
          >
            <circle
              cx={n.x}
              cy={n.y}
              r={n.r}
              fill={fill}
              stroke="var(--color-signal)"
              strokeWidth="1.5"
            />
            {/* slow heartbeat on the source node */}
            {isSource && !reduce && (
              <motion.circle
                cx={n.x}
                cy={n.y}
                r={n.r}
                fill="none"
                stroke="var(--color-signal)"
                strokeWidth="1.5"
                initial={{ scale: 1, opacity: 0.6 }}
                animate={{ scale: 2.6, opacity: 0 }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                style={{ transformOrigin: `${n.x}px ${n.y}px` }}
              />
            )}
          </motion.g>
        )
      })}
    </svg>
  )
}
