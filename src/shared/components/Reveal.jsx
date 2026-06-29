import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

/**
 * One-time scroll reveal: a subtle fade + rise as the element enters view.
 * Collapses to a no-op when the user prefers reduced motion.
 *
 * @param {{ children: React.ReactNode, delay?: number, as?: any, className?: string }} props
 */
export default function Reveal({ children, delay = 0, as = 'div', className = '' }) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] ?? motion.div

  if (reduce) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.5, delay, ease }}
    >
      {children}
    </MotionTag>
  )
}
