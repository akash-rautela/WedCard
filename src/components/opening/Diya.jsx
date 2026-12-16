import { useId } from 'react'
import { useLanguage } from '../../context/useLanguage'
import { FlameAnimation } from './FlameAnimation'

/**
 * Interactive traditional pedestal brass diya with centered upright cotton wick.
 * Tap/click/Enter ignites the lamp once; repeated taps do not restart.
 */
export function Diya({ isLit, onLight }) {
  const uid = useId().replace(/:/g, '')
  const { t } = useLanguage()

  return (
    <div className="relative z-20 flex flex-col items-center">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onLight()
        }}
        disabled={isLit}
        aria-pressed={isLit}
        aria-label={isLit ? t.opening.litAria : t.opening.tapAria}
        className={`group relative flex h-24 w-28 items-end justify-center rounded-full bg-transparent p-1 transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-[var(--color-gold-bright)] ${
          isLit ? 'cursor-default' : 'cursor-pointer active:scale-95'
        }`}
      >
        {/* Unlit pulsing target halo */}
        {!isLit && (
          <span
            aria-hidden="true"
            className="animate-diya-glow pointer-events-none absolute bottom-[36px] left-1/2 h-14 w-14 -translate-x-1/2 rounded-full border border-[rgba(240,211,148,0.45)] bg-[radial-gradient(circle,rgba(245,158,63,0.18)_0%,transparent_72%)]"
          />
        )}

        {/* Tight diya container so flame anchors directly on the wick knot */}
        <div className="relative h-16 w-24">
          <FlameAnimation isLit={isLit} />

          {/* Brass Pedestal Diya SVG (3:2 viewBox matching w-24 h-16 exactly) */}
          <svg
            viewBox="0 0 120 80"
            className="h-full w-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.8)]"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`${uid}-brass`} x1="0" y1="0" x2="1" y2="0.4">
                <stop offset="0%" stopColor="#6c5228" />
                <stop offset="28%" stopColor="#d4af6a" />
                <stop offset="52%" stopColor="#f0d394" />
                <stop offset="78%" stopColor="#a88342" />
                <stop offset="100%" stopColor="#58411d" />
              </linearGradient>
              <linearGradient id={`${uid}-brass-dark`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3c2c12" />
                <stop offset="50%" stopColor="#8a6a32" />
                <stop offset="100%" stopColor="#31230e" />
              </linearGradient>
              <linearGradient id={`${uid}-oil`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={isLit ? '#d49034' : '#322920'} />
                <stop offset="100%" stopColor={isLit ? '#7b4914' : '#1b1612'} />
              </linearGradient>
            </defs>

            {/* Pedestal base */}
            <ellipse cx="60" cy="72" rx="22" ry="4.5" fill={`url(#${uid}-brass)`} />
            <ellipse cx="60" cy="70.5" rx="18" ry="3" fill={`url(#${uid}-brass-dark)`} />

            {/* Pedestal stem & collar */}
            <path
              d="M52 70 C54 61 55 54 54 47 L66 47 C65 54 66 61 68 70 Z"
              fill={`url(#${uid}-brass)`}
            />
            <ellipse cx="60" cy="57" rx="7.5" ry="2.6" fill={`url(#${uid}-brass-dark)`} />
            <ellipse cx="60" cy="56" rx="6.5" ry="1.8" fill={`url(#${uid}-brass)`} />

            {/* Diya bowl body */}
            <path
              d="M25 24 C26 41 40 48 60 48 C80 48 94 41 95 24 Z"
              fill={`url(#${uid}-brass)`}
            />
            {/* Bowl rim & oil surface */}
            <ellipse cx="60" cy="24" rx="35" ry="6.2" fill={`url(#${uid}-brass)`} />
            <ellipse cx="60" cy="24.5" rx="31" ry="4.4" fill={`url(#${uid}-oil)`} />

            {/* Centered upright cotton wick */}
            <path
              d="M60 25 L60 15.5"
              fill="none"
              stroke={isLit ? '#ffe6b3' : '#dfd2bc'}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle
              cx="60"
              cy="15.5"
              r="1.6"
              fill={isLit ? '#fff7d6' : '#4a3d31'}
            />
          </svg>
        </div>
      </button>
    </div>
  )
}
