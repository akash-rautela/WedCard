import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import doorwayImg from '../../assets/images/sheesh-mahal-doorway.webp'

/**
 * Photorealistic Sheesh Mahal doorway backdrop with unlit-to-lit illumination
 * and flickering animated flames aligned to the dome and side-pillar diyas.
 */
export function PalaceBackdrop({ isLit }) {
  const uid = useId().replace(/:/g, '')
  const prefersReduced = useReducedMotion()

  // Coordinates in 450x800 (9:16) space aligned with sheesh-mahal-doorway.jpg
  const domeFlames = [
    { x: 43, y: 74 },
    { x: 77, y: 85 },
    { x: 111, y: 94 },
    { x: 148, y: 101 },
    { x: 188, y: 105 },
    { x: 225, y: 107 },
    { x: 263, y: 105 },
    { x: 303, y: 101 },
    { x: 344, y: 94 },
    { x: 378, y: 85 },
    { x: 407, y: 74 },
  ]

  const sideNicheY = [258, 346, 435, 523, 617]

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Photorealistic Sheesh Mahal doorway (cool & dim before ignition) */}
      <img
        src={doorwayImg}
        alt=""
        className="h-full w-full object-cover object-center transition-[filter] duration-[1400ms] ease-out"
        style={{
          filter: isLit
            ? 'brightness(1) saturate(1.05) contrast(1.02)'
            : 'brightness(0.2) saturate(0.45) contrast(1.08)',
        }}
      />

      {/* Cool midnight shadow overlay in unlit state */}
      <motion.div
        initial={false}
        animate={{ opacity: isLit ? 0 : 0.62 }}
        transition={{
          duration: prefersReduced ? 0.15 : 1.35,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 bg-[#070a15]"
      />

      {/* Warm amber radial wash spreading upward from the diya once lit */}
      <motion.div
        initial={false}
        animate={{ opacity: isLit ? 1 : 0 }}
        transition={{
          duration: prefersReduced ? 0.15 : 1.25,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 65% at 50% 80%, rgba(245, 158, 63, 0.2) 0%, rgba(217, 119, 36, 0.08) 46%, transparent 78%)',
        }}
      />

      {/* Animated flickering flame overlays matching 9:16 photo slice */}
      <svg
        viewBox="0 0 450 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={`${uid}-flame-glow`} cx="50%" cy="55%" r="55%">
            <stop offset="0%" stopColor="rgba(255, 240, 180, 0.85)" />
            <stop offset="45%" stopColor="rgba(245, 158, 63, 0.42)" />
            <stop offset="100%" stopColor="rgba(245, 158, 63, 0)" />
          </radialGradient>
        </defs>

        {/* Top Dome Diya Flames */}
        {domeFlames.map((pt, idx) => (
          <g
            key={`dome-flame-${idx}`}
            transform={`translate(${pt.x}, ${pt.y})`}
            style={{
              opacity: isLit ? 1 : 0,
              transition: `opacity 1.4s ease-out ${450 + idx * 90}ms`,
            }}
          >
            <circle
              cx="0"
              cy="-6"
              r="14"
              fill={`url(#${uid}-flame-glow)`}
              className={isLit && !prefersReduced ? 'animate-diya-glow' : ''}
              style={{ animationDelay: `${idx * 0.22}s` }}
            />
            <g
              className={isLit && !prefersReduced ? 'animate-mini-flame' : ''}
              style={{ animationDelay: `${idx * 0.19}s` }}
            >
              <path
                d="M 0 -13 C 3.2 -7.5 3.4 -2 0 0 C -3.4 -2 -3.2 -7.5 0 -13 Z"
                fill="#ffd166"
              />
              <path
                d="M 0 -9.5 C 1.6 -6 1.7 -2.2 0 -0.8 C -1.7 -2.2 -1.6 -6 0 -9.5 Z"
                fill="#fffbe6"
              />
            </g>
          </g>
        ))}

        {/* Left & Right Pillar Niche Diya Flames (cascading gently bottom-to-top) */}
        {sideNicheY.map((y, idx) => {
          const delayMs = 350 + (sideNicheY.length - 1 - idx) * 190
          return (
            <g key={`side-niche-${idx}`}>
              {[
                { x: 33, offset: 0 },
                { x: 418, offset: 0.17 },
              ].map((col, sideIdx) => (
                <g
                  key={`side-${sideIdx}-${idx}`}
                  transform={`translate(${col.x}, ${y})`}
                  style={{
                    opacity: isLit ? 1 : 0,
                    transition: `opacity 1.6s ease-out ${delayMs}ms`,
                  }}
                >
                  <circle
                    cx="0"
                    cy="-6"
                    r="16"
                    fill={`url(#${uid}-flame-glow)`}
                    className={isLit && !prefersReduced ? 'animate-diya-glow' : ''}
                    style={{ animationDelay: `${col.offset + idx * 0.28}s` }}
                  />
                  <g
                    className={isLit && !prefersReduced ? 'animate-mini-flame' : ''}
                    style={{ animationDelay: `${col.offset + idx * 0.25}s` }}
                  >
                    <path
                      d="M 0 -13 C 3.2 -7.5 3.4 -2 0 0 C -3.4 -2 -3.2 -7.5 0 -13 Z"
                      fill="#ffd166"
                    />
                    <path
                      d="M 0 -9.5 C 1.6 -6 1.7 -2.2 0 -0.8 C -1.7 -2.2 -1.6 -6 0 -9.5 Z"
                      fill="#fffbe6"
                    />
                  </g>
                </g>
              ))}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
