import { useId } from 'react'
import { ArchFrame } from '../common'

/**
 * Ornate cusped-arch vignette for each celebration event.
 * Renders client photography when `imageSrc` is supplied, or a detailed
 * Sheesh Mahal themed vignette matching the reference screenshots.
 */
export function TimelineEventImage({ eventId, imageSrc, imageAlt }) {
  const uid = useId().replace(/:/g, '')

  return (
    <ArchFrame
      variant="cusped"
      aspectClass="aspect-[3/4]"
      className="max-w-[165px] sm:max-w-[195px]"
      innerClassName="bg-[#0b0d17]"
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      ) : (
        <svg
          viewBox="0 0 180 240"
          className="h-full w-full"
          role="img"
          aria-label={imageAlt}
        >
          <defs>
            <radialGradient id={`${uid}-glow`} cx="50%" cy="72%" r="60%">
              <stop offset="0%" stopColor="rgba(245, 166, 66, 0.42)" />
              <stop offset="55%" stopColor="rgba(168, 108, 42, 0.16)" />
              <stop offset="100%" stopColor="rgba(11, 13, 23, 0.95)" />
            </radialGradient>
            <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9b7f4a" />
              <stop offset="50%" stopColor="#efd497" />
              <stop offset="100%" stopColor="#8c6d38" />
            </linearGradient>
          </defs>

          {/* Palace hall interior background */}
          <rect width="180" height="240" fill="#090b13" />
          <rect width="180" height="240" fill={`url(#${uid}-glow)`} />

          {/* Background jali / Sheesh Mahal arch lattice */}
          <path
            d="M42 215 L42 105 C42 75 66 56 90 45 C114 56 138 75 138 105 L138 215"
            fill="none"
            stroke="rgba(212, 175, 106, 0.25)"
            strokeWidth="1"
          />
          <path
            d="M62 215 L62 118 C62 96 76 82 90 74 C104 82 118 96 118 118 L118 215"
            fill="none"
            stroke="rgba(212, 175, 106, 0.2)"
            strokeWidth="0.9"
          />

          {/* Event-specific ceremonial illustration */}
          {eventId === 'mehendi' && (
            <g>
              {/* Hanging jasmine & marigold garlands */}
              <line x1="56" y1="62" x2="56" y2="178" stroke="#d8d2c5" strokeWidth="1.4" strokeDasharray="3 3" />
              <line x1="124" y1="62" x2="124" y2="178" stroke="#d8d2c5" strokeWidth="1.4" strokeDasharray="3 3" />
              {/* Emerald jhoola swing */}
              <rect x="46" y="166" width="88" height="14" rx="4" fill="#3a6b35" stroke={`url(#${uid}-gold)`} strokeWidth="1.2" />
              <path d="M52 180 L52 198 M128 180 L128 198" stroke={`url(#${uid}-gold)`} strokeWidth="2" />
              {/* Henna platter in foreground */}
              <ellipse cx="90" cy="208" rx="28" ry="6" fill={`url(#${uid}-gold)`} />
              <circle cx="82" cy="206" r="4" fill="#5e8c45" />
              <circle cx="96" cy="206" r="4" fill="#d97724" />
            </g>
          )}

          {eventId === 'sangeet' && (
            <g>
              {/* Draped palace stage */}
              <ellipse cx="90" cy="196" rx="52" ry="12" fill="#2a1c3b" stroke={`url(#${uid}-gold)`} strokeWidth="1.2" />
              {/* Dholak / Tabla */}
              <ellipse cx="66" cy="184" rx="14" ry="8" fill="#7c4a26" stroke={`url(#${uid}-gold)`} strokeWidth="1" />
              <ellipse cx="96" cy="186" rx="10" ry="7" fill="#9a6432" stroke={`url(#${uid}-gold)`} strokeWidth="1" />
              {/* Sitar neck */}
              <line x1="122" y1="184" x2="142" y2="128" stroke={`url(#${uid}-gold)`} strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="119" cy="187" r="9" fill="#6b3e1f" stroke={`url(#${uid}-gold)`} strokeWidth="1" />
            </g>
          )}

          {eventId === 'wedding' && (
            <g>
              {/* Mandap pillars */}
              <rect x="46" y="114" width="7" height="94" fill={`url(#${uid}-gold)`} opacity="0.85" />
              <rect x="127" y="114" width="7" height="94" fill={`url(#${uid}-gold)`} opacity="0.85" />
              {/* Marigold canopy drape */}
              <path
                d="M40 116 Q65 132 90 118 Q115 132 140 116 L136 106 Q90 118 44 106 Z"
                fill="#d95f34"
                stroke="#efd497"
                strokeWidth="0.9"
              />
              {/* Ceremonial seats & sacred fire */}
              <rect x="64" y="182" width="18" height="16" rx="2" fill="#8f2626" stroke={`url(#${uid}-gold)`} strokeWidth="0.9" />
              <rect x="98" y="182" width="18" height="16" rx="2" fill="#8f2626" stroke={`url(#${uid}-gold)`} strokeWidth="0.9" />
              <path d="M90 198 C86 190 94 188 90 180 C95 186 96 193 90 198 Z" fill="#ffb84d" />
            </g>
          )}

          {/* Foreground row of warm diyas */}
          {[32, 54, 126, 148].map((dx) => (
            <g key={dx}>
              <ellipse cx={dx} cy="222" rx="6" ry="2.5" fill={`url(#${uid}-gold)`} />
              <ellipse cx={dx} cy="217" rx="2" ry="4" fill="#fff0b8" />
            </g>
          ))}
        </svg>
      )}
    </ArchFrame>
  )
}
