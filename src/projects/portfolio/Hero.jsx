import { motion, useReducedMotion } from 'framer-motion'
import SystemsDiagram from './SystemsDiagram'
import { profile } from '../../content/profile'

const ease = [0.22, 1, 0.36, 1]

function useStagger() {
  const reduce = useReducedMotion()
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.12, delayChildren: reduce ? 0 : 0.1 } },
  }
  const item = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
  }
  return { container, item }
}

export default function Hero() {
  const { container, item } = useStagger()

  return (
    <section className="relative mx-auto max-w-6xl px-6 pt-28 pb-20 sm:pt-36">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left: copy */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="label-mono mb-6">
            // senior software engineer · backend + ai
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-[1.04] tracking-tight text-fg"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-[clamp(1.05rem,2.2vw,1.35rem)] leading-relaxed text-fg/90"
          >
            {profile.positioning}
          </motion.p>

          <motion.p variants={item} className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            {profile.approach}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-md bg-signal px-5 py-2.5 text-sm font-semibold text-ink transition-transform duration-200 hover:-translate-y-0.5"
            >
              View projects
            </a>
            <a
              href="#writing"
              className="rounded-md border border-line px-5 py-2.5 text-sm font-medium text-fg transition-colors duration-200 hover:border-signal hover:text-signal"
            >
              Read the blog
            </a>
            <a
              href="#contact"
              className="px-2 py-2.5 text-sm font-medium text-muted underline-offset-4 transition-colors duration-200 hover:text-fg hover:underline"
            >
              Contact
            </a>
          </motion.div>

          <motion.p variants={item} className="label-mono mt-10 text-muted">
            <span className="text-signal">●</span>&nbsp;&nbsp;{profile.openToRoles}
          </motion.p>
        </motion.div>

        {/* Right: signature systems diagram */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease }}
          className="relative mx-auto w-full max-w-md"
        >
          <SystemsDiagram className="h-auto w-full" />
        </motion.div>
      </div>
    </section>
  )
}
