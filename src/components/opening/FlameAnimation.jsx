import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * Multi-layered organic diya flame anchored directly onto the upright wick
 * with subtle continuous flicker and zero horizontal transform drift.
 */
export function FlameAnimation({ isLit }) {
  const uid = useId().replace(/:/g, '')
  const prefersReduced = useReducedMotion()

  if (!isLit) {
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, scaleY: 0.25, scaleX: 0.5 }}
      animate={{ opacity: 1, scaleY: 1, scaleX: 1 }}
      transition={{
        duration: prefersReduced ? 0.1 : 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="pointer-events-none absolute inset-x-0 bottom-[73%] z-10 mx-auto h-14 w-12 origin-bottom"
      aria-hidden="true"
    >
      {/* Soft outer amber aura around the flame */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle closest-side at 50% 65%, rgba(255, 198, 92, 0.62) 0%, rgba(245, 145, 36, 0.24) 55%, rgba(245, 145, 36, 0) 100%)',
        }}
      />

      {/* Flickering layered teardrop flame */}
      <div
        className={`${
          prefersReduced ? '' : 'animate-flame'
        } absolute inset-x-0 bottom-0 mx-auto h-11 w-5`}
      >
        <svg viewBox="0 0 32 64" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id={`${uid}-outer`} x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#fff7d6" />
              <stop offset="40%" stopColor="#ffd166" />
              <stop offset="82%" stopColor="#f5821f" />
              <stop offset="100%" stopColor="rgba(217, 102, 24, 0.35)" />
            </linearGradient>
            <linearGradient id={`${uid}-core`} x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="68%" stopColor="#fff3b8" />
              <stop offset="100%" stopColor="#f5b041" />
            </linearGradient>
          </defs>

          {/* Outer warm teardrop reaching down onto the upright wick */}
          <path
            d="M16 4 C21 17 28 31 27 46 C26 57 22 64 16 64 C10 64 6 57 5 46 C4 31 11 17 16 4 Z"
            fill={`url(#${uid}-outer)`}
          />

          {/* Bright cream-white inner core */}
          <path
            d="M16 20 C19 30 22 39 21 48 C21 55 19 59 16 59 C13 59 11 55 11 48 C10 39 13 30 16 20 Z"
            fill={`url(#${uid}-core)`}
          />
        </svg>
      </div>
    </motion.div>
  )
}
