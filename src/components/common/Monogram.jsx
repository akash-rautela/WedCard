import { useId } from 'react'

/**
 * Ornate circular gold couple monogram crest or royal wedding seal.
 */
export function Monogram({
  initials = 'T & V',
  sealMonogram = 'TV',
  sealTopText = 'TANYA & VIKRAM',
  sealBottomText = 'तान्या · विक्रम',
  variant = 'crest',
  size = 'md',
  className = '',
}) {
  const uid = useId().replace(/:/g, '')

  if (variant === 'seal') {
    return (
      <div
        className={`inline-flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28 ${className}`}
        aria-label={`Royal wedding seal ${sealTopText}`}
      >
        <svg viewBox="0 0 140 140" className="h-full w-full" aria-hidden="true">
          <defs>
            <path id={`${uid}-top-arc`} d="M 24 70 A 46 46 0 1 1 116 70" />
            <path id={`${uid}-bot-arc`} d="M 26 74 A 44 44 0 0 0 114 74" />
          </defs>

          <circle
            cx="70"
            cy="70"
            r="64"
            fill="rgba(11, 14, 25, 0.9)"
            stroke="rgba(232, 224, 210, 0.52)"
            strokeWidth="1.2"
          />
          <circle
            cx="70"
            cy="70"
            r="59"
            fill="none"
            stroke="rgba(212, 175, 106, 0.36)"
            strokeWidth="0.7"
          />
          <circle
            cx="70"
            cy="70"
            r="38"
            fill="none"
            stroke="rgba(232, 224, 210, 0.4)"
            strokeWidth="0.8"
          />

          {/* Tiny flanking dots */}
          <circle cx="20" cy="70" r="1.4" fill="#d4af6a" />
          <circle cx="120" cy="70" r="1.4" fill="#d4af6a" />

          {/* Curved top English & bottom Hindi names */}
          <text
            fill="rgba(232, 224, 210, 0.85)"
            fontSize="7.4"
            letterSpacing="2.2"
            fontFamily="Cormorant Garamond, Georgia, serif"
          >
            <textPath href={`#${uid}-top-arc`} startOffset="50%" textAnchor="middle">
              {sealTopText}
            </textPath>
          </text>

          <text
            fill="rgba(212, 175, 106, 0.85)"
            fontSize="7.5"
            fontFamily="Noto Serif Devanagari, serif"
          >
            <textPath href={`#${uid}-bot-arc`} startOffset="50%" textAnchor="middle">
              {sealBottomText}
            </textPath>
          </text>

          {/* Center intertwined serif initials */}
          <text
            x="64"
            y="80"
            textAnchor="middle"
            fill="#f2ebe0"
            fontSize="36"
            fontWeight="500"
            fontFamily="Cormorant Garamond, Georgia, serif"
          >
            {sealMonogram[0] || 'T'}
          </text>
          <text
            x="79"
            y="85"
            textAnchor="middle"
            fill="#d4af6a"
            fontSize="30"
            fontWeight="500"
            fontFamily="Cormorant Garamond, Georgia, serif"
          >
            {sealMonogram[1] || 'V'}
          </text>
        </svg>
      </div>
    )
  }

  const dimensions =
    size === 'sm'
      ? 'h-14 w-14 text-lg'
      : size === 'lg'
        ? 'h-24 w-24 text-3xl'
        : 'h-18 w-18 text-2xl'

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full border border-[var(--color-gold-border)] bg-[radial-gradient(circle_at_center,rgba(212,175,106,0.12)_0%,rgba(12,15,27,0.92)_75%)] shadow-[var(--shadow-gold-glow)] ${dimensions} ${className}`}
      aria-label={`Couple monogram ${initials}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-[rgba(212,175,106,0.35)]"
      />
      <span className="font-script text-[var(--color-gold-bright)] leading-none">
        {initials}
      </span>
    </div>
  )
}
