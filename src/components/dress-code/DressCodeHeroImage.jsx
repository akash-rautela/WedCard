import { useId } from 'react'

/**
 * Group attire inspiration illustration matching the 7 coordinated guest
 * silhouettes seen in the Dress Code reference screen, or a client-supplied photo.
 */
export function DressCodeHeroImage({ src, alt }) {
  const uid = useId().replace(/:/g, '')

  const outfits = [
    { x: 42, type: 'lehenga', primary: '#d8be86', accent: '#f3e3ba' },
    { x: 96, type: 'sherwani', primary: '#eae2d2', accent: '#c9a45b' },
    { x: 150, type: 'saree', primary: '#56233a', accent: '#d4af6a' },
    { x: 204, type: 'bandhgala', primary: '#17203b', accent: '#8e98b2' },
    { x: 258, type: 'anarkali', primary: '#aeb6c2', accent: '#e5e9f0' },
    { x: 312, type: 'lehenga', primary: '#8b2424', accent: '#1d4939' },
    { x: 366, type: 'bandhgala', primary: '#141720', accent: '#ebe3d3' },
  ]

  return (
    <div className="mx-auto mt-6 w-full max-w-[420px]">
      {src ? (
        <div
          className="mx-auto w-full overflow-hidden"
          style={{
            maskImage:
              'radial-gradient(ellipse 92% 88% at 50% 52%, black 68%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 92% 88% at 50% 52%, black 68%, transparent 100%)',
          }}
        >
          <img
            src={src}
            alt={alt || 'Wedding attire inspiration'}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-cover"
          />
        </div>
      ) : (
        <svg
          viewBox="0 0 410 150"
          className="h-auto w-full drop-shadow-[0_10px_24px_rgba(0,0,0,0.85)]"
          role="img"
          aria-label="Coordinated Indian wedding attire palette silhouettes"
        >
          <defs>
            <linearGradient id={`${uid}-floor`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(212,175,106,0.22)" />
              <stop offset="100%" stopColor="rgba(7,9,17,0)" />
            </linearGradient>
          </defs>

          <ellipse cx="205" cy="140" rx="185" ry="9" fill={`url(#${uid}-floor)`} />

          {outfits.map((fig, idx) => (
            <g key={`attire-${idx}`} transform={`translate(${fig.x}, 18)`}>
              {/* Head / hair silhouette */}
              <circle cx="0" cy="12" r="7.5" fill="#2a221d" />
              {/* Shoulders & outfit body */}
              {fig.type === 'lehenga' || fig.type === 'anarkali' ? (
                <g>
                  <path
                    d="M-9 24 Q0 20 9 24 L11 45 L-11 45 Z"
                    fill={fig.primary}
                  />
                  <path
                    d="M-11 45 L11 45 L20 116 Q0 120 -20 116 Z"
                    fill={fig.primary}
                    stroke={fig.accent}
                    strokeWidth="1"
                  />
                  {/* Dupatta drape */}
                  <path
                    d="M-9 24 Q-16 62 -14 112 L-5 112 Q-6 64 4 26 Z"
                    fill={fig.accent}
                    opacity="0.88"
                  />
                </g>
              ) : fig.type === 'saree' ? (
                <g>
                  <path
                    d="M-9 24 Q0 20 9 24 L10 44 L-10 44 Z"
                    fill={fig.primary}
                  />
                  <path
                    d="M-10 44 L10 44 L14 116 Q0 119 -14 116 Z"
                    fill={fig.primary}
                    stroke={fig.accent}
                    strokeWidth="1"
                  />
                  {/* Saree pallu diagonal */}
                  <path
                    d="M-9 24 L10 66 L7 115 L-12 112 Z"
                    fill={fig.primary}
                    stroke={fig.accent}
                    strokeWidth="1.2"
                  />
                </g>
              ) : (
                <g>
                  {/* Sherwani / Bandhgala jacket + trousers */}
                  <path
                    d="M-11 24 Q0 20 11 24 L13 78 L-13 78 Z"
                    fill={fig.primary}
                    stroke={fig.accent}
                    strokeWidth="0.9"
                  />
                  <rect x="-8" y="78" width="6.5" height="38" fill={fig.accent} opacity="0.9" />
                  <rect x="1.5" y="78" width="6.5" height="38" fill={fig.accent} opacity="0.9" />
                  {fig.type === 'sherwani' && (
                    <path
                      d="M-10 24 L-14 84 L-7 84 L-4 26 Z"
                      fill={fig.accent}
                      opacity="0.9"
                    />
                  )}
                </g>
              )}
            </g>
          ))}
        </svg>
      )}
    </div>
  )
}
