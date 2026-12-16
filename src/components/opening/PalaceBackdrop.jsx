import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import doorwayImg from '../../assets/images/sheesh-mahal-doorway.webp'

/**
 * Photorealistic Sheesh Mahal doorway backdrop with:
 * - Subtle restrained twinkling stars in the dark central sanctuary sky
 * - Warm mirrorwork shine sweep + delicate mirror glints when lamps are lit
 * - Flickering dome & side-niche diya flames
 */
export function PalaceBackdrop({ isLit }) {
  const uid = useId().replace(/:/g, '')
  const prefersReduced = useReducedMotion()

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

  // Restrained, delicate stars in the dark central doorway sky
  const archStars = [
    { x: 148, y: 278, r: 1.1, delay: '0.1s' },
    { x: 295, y: 272, r: 1.0, delay: '1.2s' },
    { x: 126, y: 332, r: 0.9, delay: '2.1s' },
    { x: 318, y: 326, r: 1.2, delay: '0.7s' },
    { x: 162, y: 505, r: 1.0, delay: '1.8s' },
    { x: 288, y: 496, r: 0.9, delay: '2.6s' },
    { x: 132, y: 564, r: 1.1, delay: '0.5s' },
    { x: 312, y: 558, r: 1.0, delay: '1.5s' },
    { x: 224, y: 248, r: 1.2, delay: '2.3s' },
  ]

  // Subtle mirrorwork shine glints across carved Sheesh Mahal arches when lit
  const mirrorGlints = [
    { x: 116, y: 204, size: 7, delay: '0.4s' },
    { x: 334, y: 208, size: 6.5, delay: '1.3s' },
    { x: 88, y: 306, size: 6, delay: '2.1s' },
    { x: 362, y: 312, size: 6.5, delay: '0.9s' },
    { x: 74, y: 468, size: 5.5, delay: '1.8s' },
    { x: 376, y: 474, size: 6, delay: '2.7s' },
    { x: 176, y: 158, size: 6, delay: '1.1s' },
    { x: 276, y: 156, size: 6.5, delay: '2.4s' },
  ]

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Photorealistic Sheesh Mahal doorway */}
      <img
        src={doorwayImg}
        alt=""
        className="h-full w-full object-cover object-center transition-[filter] duration-[1400ms] ease-out"
        style={{
          filter: isLit
            ? 'brightness(1.06) saturate(1.08) contrast(1.03)'
            : 'brightness(0.22) saturate(0.45) contrast(1.08)',
        }}
      />

      {/* Cool midnight shadow overlay in unlit state */}
      <motion.div
        initial={false}
        animate={{ opacity: isLit ? 0 : 0.6 }}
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
            'radial-gradient(ellipse 88% 70% at 50% 78%, rgba(245, 162, 68, 0.24) 0%, rgba(217, 119, 36, 0.09) 48%, transparent 80%)',
        }}
      />

      {/* Gentle diagonal mirror-shine sweep across the carved doorway when lit */}
      {isLit && !prefersReduced && (
        <div
          className="animate-mirror-sweep absolute inset-y-0 left-0 w-1/2"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255, 232, 175, 0.16) 50%, transparent 100%)',
          }}
        />
      )}

      {/* Stars, mirror glints & flickering flame overlays */}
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

        {/* Subtle twinkling stars in the dark arch sanctuary */}
        {archStars.map((st, idx) => (
          <circle
            key={`arch-star-${idx}`}
            cx={st.x}
            cy={st.y}
            r={st.r}
            fill={idx % 2 === 0 ? '#fff7e0' : '#ebd08e'}
            className={!prefersReduced ? 'animate-star-twinkle' : ''}
            style={{
              animationDelay: st.delay,
              opacity: isLit ? 0.72 : 0.45,
            }}
          />
        ))}

        {/* Delicate mirror-facet glints across the Sheesh Mahal stone & glasswork when lit */}
        {isLit &&
          mirrorGlints.map((gl, idx) => (
            <g
              key={`glint-${idx}`}
              transform={`translate(${gl.x}, ${gl.y})`}
              className={!prefersReduced ? 'animate-mirror-glint' : ''}
              style={{ animationDelay: gl.delay }}
            >
              <path
                d={`M 0 -${gl.size} Q 0.8 -0.8 ${gl.size} 0 Q 0.8 0.8 0 ${gl.size} Q -0.8 0.8 -${gl.size} 0 Q -0.8 -0.8 0 -${gl.size} Z`}
                fill="#fff4cf"
              />
            </g>
          ))}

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

        {/* Left & Right Pillar Niche Diya Flames */}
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
