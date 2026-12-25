import { motion, useReducedMotion } from 'framer-motion'
import SystemsDiagram from './SystemsDiagram'
import { profile } from '../../content/profile'

const ease = [0.22, 1, 0.36, 1]

function useStagger() {
  const reduce = useReducedMotion()
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.1, delayChildren: reduce ? 0 : 0.05 } },
  }
  const item = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
  }
  return { container, item }
}

export default function Hero() {
  const { container, item } = useStagger()
  const availability = profile.openToRoles.charAt(0).toUpperCase() + profile.openToRoles.slice(1)

  return (
    <section className="hero-glow relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 pt-20 pb-24 sm:pt-28 lg:grid-cols-[1.25fr_0.75fr] lg:pb-32">
        {/* Left: copy */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-xs text-muted backdrop-blur"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            {availability.replace(/\bai\b/i, 'AI')}
          </motion.p>

          <motion.p variants={item} className="label-mono mb-5">
            Senior Software Engineer · Backend + AI
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-[clamp(3.25rem,9vw,6.5rem)] leading-[0.95] tracking-[-0.02em] text-fg"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-xl text-[clamp(1.15rem,2.2vw,1.45rem)] leading-snug tracking-tight text-fg"
          >
            {profile.positioning}
          </motion.p>

          <motion.p variants={item} className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            {profile.approach}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-fg/10"
            >
              View projects
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#writing"
              className="inline-flex items-center rounded-full border border-line bg-surface/60 px-5 py-2.5 text-sm font-medium text-fg transition-colors duration-200 hover:border-fg/30"
            >
              Read the blog
            </a>
            <a href="#contact" className="link-quiet ml-1 py-2.5 text-sm font-medium text-muted hover:text-fg">
              Contact
            </a>
          </motion.div>
        </motion.div>

        {/* Right: signature systems diagram, framed like a figure */}
        <motion.figure
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="relative mx-auto w-full max-w-[18rem] sm:max-w-sm lg:max-w-none"
        >
          <div className="rounded-3xl border border-line bg-surface/70 p-4 shadow-[0_1px_0_rgba(0,0,0,0.02),0_30px_60px_-30px_rgba(0,0,0,0.15)] backdrop-blur">
            <SystemsDiagram className="h-auto w-full" />
          </div>
          <figcaption className="label-mono mt-4 flex items-center justify-between px-1">
            <span>fig. 01</span>
            <span>event-driven, at rest</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
