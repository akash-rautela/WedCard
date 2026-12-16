import { motion, useReducedMotion } from 'framer-motion'

/**
 * Gentle scroll-triggered reveal wrapper that automatically simplifies
 * when the user prefers reduced motion.
 */
export function ScrollReveal({
  children,
  delay = 0,
  yOffset = 20,
  className = '',
}) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
