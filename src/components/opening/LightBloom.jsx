import { motion, useReducedMotion } from 'framer-motion'

/**
 * Radial warm amber/gold light bloom expanding outward from the diya
 * once lit, plus a gentle breathing halo while illuminated.
 */
export function LightBloom({ isLit }) {
  const prefersReduced = useReducedMotion()

  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Initial expanding radial bloom centered on the diya */}
      <motion.div
        initial={false}
        animate={{
          opacity: isLit ? 0.9 : 0,
          scale: isLit ? 1 : 0.18,
        }}
        transition={{
          duration: prefersReduced ? 0.15 : 1.15,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute left-1/2 bottom-[17%] h-[540px] w-[540px] -translate-x-1/2 translate-y-1/2"
        style={{
          background:
            'radial-gradient(circle closest-side, rgba(255, 224, 150, 0.44) 0%, rgba(245, 158, 63, 0.25) 35%, rgba(217, 119, 36, 0.08) 68%, rgba(0, 0, 0, 0) 100%)',
        }}
      />

      {/* Ambient breathing warm pulse directly around the flame */}
      {isLit && (
        <div
          className="animate-diya-glow absolute left-1/2 bottom-[18%] h-52 w-52 -translate-x-1/2 translate-y-1/2"
          style={{
            background:
              'radial-gradient(circle closest-side, rgba(255, 238, 178, 0.44) 0%, rgba(245, 158, 63, 0.18) 52%, rgba(245, 158, 63, 0) 100%)',
          }}
        />
      )}
    </div>
  )
}
