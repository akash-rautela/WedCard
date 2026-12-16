import { motion, useReducedMotion } from 'framer-motion'

/**
 * Vertical gold spine running behind the timeline diamond markers,
 * growing downward gently when scrolled into view.
 */
export function TimelineTrack({ children }) {
  const prefersReduced = useReducedMotion()

  return (
    <div className="relative mx-auto mt-10 w-full max-w-[460px]">
      <motion.div
        aria-hidden="true"
        initial={prefersReduced ? { scaleY: 1 } : { scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: prefersReduced ? 0.1 : 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 origin-top"
        style={{
          background:
            'linear-gradient(180deg, rgba(212,175,106,0) 0%, rgba(212,175,106,0.55) 10%, rgba(212,175,106,0.55) 90%, rgba(212,175,106,0) 100%)',
        }}
      />
      <div className="relative space-y-12 sm:space-y-16">{children}</div>
    </div>
  )
}
