import { useId } from 'react'

/**
 * Ornate Mughal arch frame used for invitation cards, timeline vignettes,
 * and couple/family portrait frames.
 *
 * Variants:
 * - "cusped": Scalloped Sheesh Mahal arch (matches timeline & portrait frames)
 * - "tall":   Graceful pointed Mughal arch
 * - "tome":   Royal stepped Mughal cusped arch with apex finial (matches formal invitation card)
 */
export function ArchFrame({
  children,
  variant = 'cusped',
  className = '',
  innerClassName = '',
  aspectClass = 'aspect-[3/4]',
}) {
  const uid = useId().replace(/:/g, '')
  const clipId = `arch-clip-${uid}`
  const gradId = `arch-gold-${uid}`

  if (variant === 'tome') {
    // 320x620 vertical royal Mughal invitation arch matching reference tome card
    const innerArchPath =
      'M 28 604 L 28 242 C 28 224 40 214 50 207 C 46 186 60 172 76 172 C 76 148 94 134 112 136 C 118 112 138 96 154 84 C 157 76 159 68 160 58 C 161 68 163 76 166 84 C 182 96 202 112 208 136 C 226 134 244 148 244 172 C 260 172 274 186 270 207 C 280 214 292 224 292 242 L 292 604 Z'

    const outerStepPath =
      'M 18 608 L 18 240 C 18 216 32 204 42 197 C 38 173 54 158 70 158 C 72 132 90 118 108 120 C 115 96 136 80 153 68 C 156 58 158 50 160 40 C 162 50 164 58 167 68 C 184 80 205 96 212 120 C 230 118 248 132 250 158 C 266 158 282 173 278 197 C 288 204 302 216 302 240 L 302 608 Z'

    return (
      <div className={`relative mx-auto w-full ${aspectClass} ${className}`}>
        <svg
          viewBox="0 0 320 620"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path
                d={innerArchPath}
                transform="scale(0.003125, 0.0016129)"
              />
            </clipPath>
            <linearGradient id={gradId} x1="0" y1="0" x2="320" y2="620" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9b7f4a" />
              <stop offset="28%" stopColor="#efd497" />
              <stop offset="52%" stopColor="#d4af6a" />
              <stop offset="78%" stopColor="#efd497" />
              <stop offset="100%" stopColor="#8a6f3e" />
            </linearGradient>
          </defs>

          {/* Outer stepped slate-charcoal architectural band */}
          <path
            d={outerStepPath}
            fill="none"
            stroke="rgba(168, 174, 188, 0.36)"
            strokeWidth="8"
          />
          <path
            d={outerStepPath}
            fill="none"
            stroke="rgba(212, 175, 106, 0.35)"
            strokeWidth="1.2"
          />

          {/* Apex lotus-bud finial above crown */}
          <path
            d="M 160 12 C 164 20 165 27 160 34 C 155 27 156 20 160 12 Z"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="1.6"
          />

          {/* Inner fine antique gold arch border */}
          <path
            d={innerArchPath}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="1.6"
          />
        </svg>

        <div
          style={{ clipPath: `url(#${clipId})` }}
          className={`relative z-10 h-full w-full overflow-hidden bg-[var(--color-panel)] shadow-[var(--shadow-card)] ${innerClassName}`}
        >
          {children}
        </div>
      </div>
    )
  }

  // Cusped Mughal arch path inside 300x400 viewBox
  const cuspedPath =
    'M 18 386 L 18 150 C 18 134 28 126 36 122 C 34 106 46 95 58 95 C 58 78 72 68 85 70 C 90 54 104 47 117 50 C 124 34 138 25 150 16 C 162 25 176 34 183 50 C 196 47 210 54 215 70 C 228 68 242 78 242 95 C 254 95 266 106 264 122 C 272 126 282 134 282 150 L 282 386 Z'

  // Smooth pointed palace arch path inside 300x400 viewBox
  const tallPath =
    'M 16 386 L 16 160 C 16 90 78 44 150 18 C 222 44 284 90 284 160 L 284 386 Z'

  const activePath = variant === 'tall' ? tallPath : cuspedPath

  return (
    <div className={`relative mx-auto w-full ${aspectClass} ${className}`}>
      <svg
        viewBox="0 0 300 400"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={activePath} transform="scale(0.0033333, 0.0025)" />
          </clipPath>
          <linearGradient id={gradId} x1="0" y1="0" x2="300" y2="400" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9b7f4a" />
            <stop offset="28%" stopColor="#efd497" />
            <stop offset="52%" stopColor="#d4af6a" />
            <stop offset="78%" stopColor="#efd497" />
            <stop offset="100%" stopColor="#8a6f3e" />
          </linearGradient>
        </defs>

        <path
          d={activePath}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="2.8"
        />
        <path
          d={activePath}
          fill="none"
          stroke="rgba(239, 212, 151, 0.4)"
          strokeWidth="0.9"
          transform="translate(150, 200) scale(0.96) translate(-150, -200)"
        />
      </svg>

      <div
        style={{ clipPath: `url(#${clipId})` }}
        className={`relative z-10 h-full w-full overflow-hidden bg-[var(--color-panel)] shadow-[var(--shadow-card)] ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  )
}
