import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * Multi-layered realistic oil-lamp flame anchored directly onto the upright wick:
 * - Outer amber/golden tear with organic wind sway
 * - Independently dancing cream-white inner core
 * - Subtle blue combustion tint at wick base + rising micro-sparks
 */
export function FlameAnimation({ isLit }) {
  const uid = useId().replace(/:/g, '')
  const prefersReduced = useReducedMotion()

  if (!isLit) {
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, scaleY: 0.2, scaleX: 0.5 }}
      animate={{ opacity: 1, scaleY: 1, scaleX: 1 }}
      transition={{
        duration: prefersReduced ? 0.1 : 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="pointer-events-none absolute inset-x-0 bottom-[73%] z-10 mx-auto h-16 w-14 origin-bottom"
      aria-hidden="true"
    >
      {/* Soft warm aura radiating around the flame */}
      <div
        className="animate-diya-glow absolute inset-0"
        style={{
          background:
            'radial-gradient(circle closest-side at 50% 66%, rgba(255, 206, 108, 0.72) 0%, rgba(245, 145, 36, 0.28) 54%, rgba(245, 145, 36, 0) 100%)',
        }}
      />

      {/* Rising golden ember micro-sparks */}
      {!prefersReduced && (
        <>
          <span
            className="animate-spark absolute top-3 left-[46%] h-1 w-1 rounded-full bg-[#ffe8a3]"
            style={{ animationDelay: '0.2s' }}
          />
          <span
            className="animate-spark absolute top-4 left-[54%] h-0.5 w-0.5 rounded-full bg-[#ffd166]"
            style={{ animationDelay: '1.15s' }}
          />
        </>
      )}

      {/* Outer natural swaying flame */}
      <div
        className={`${
          prefersReduced ? '' : 'animate-flame'
        } absolute inset-x-0 bottom-0 mx-auto h-13 w-6 drop-shadow-[0_0_10px_rgba(255,170,58,0.75)]`}
      >
        <svg viewBox="0 0 36 72" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id={`${uid}-outer`} x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#fff9de" />
              <stop offset="32%" stopColor="#ffd46b" />
              <stop offset="72%" stopColor="#f5821f" />
              <stop offset="94%" stopColor="rgba(217, 94, 20, 0.65)" />
              <stop offset="100%" stopColor="rgba(120, 155, 255, 0.25)" />
            </linearGradient>
            <linearGradient id={`${uid}-core`} x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="65%" stopColor="#fff5c0" />
              <stop offset="100%" stopColor="#f7b94c" />
            </linearGradient>
          </defs>

          {/* Outer golden-amber flame */}
          <path
            d="M18 3 C23 18 31 34 30 51 C29 63 24 70 18 70 C12 70 7 63 6 51 C5 34 13 18 18 3 Z"
            fill={`url(#${uid}-outer)`}
          />

          {/* Subtle blue-violet combustion hue right at the wick */}
          <ellipse cx="18" cy="65" rx="5.5" ry="3.5" fill="rgba(105, 155, 255, 0.35)" />

          {/* Independent dancing inner cream-white core */}
          <g className={prefersReduced ? '' : 'animate-flame-core'}>
            <path
              d="M18 22 C21.5 33 24.5 43 23.5 53 C23 61 20.8 65 18 65 C15.2 65 13 61 12.5 53 C11.5 43 14.5 33 18 22 Z"
              fill={`url(#${uid}-core)`}
            />
          </g>
        </svg>
      </div>
    </motion.div>
  )
}
