import { useId } from 'react'

/**
 * Pearl-and-antique-gold floral filigree divider matching the central
 * medallion ornament used between sections in the Sheesh Mahal reference.
 */
export function OrnamentDivider({ className = '', size = 'md' }) {
  const gradId = useId()
  const widthClass =
    size === 'sm' ? 'w-36' : size === 'lg' ? 'w-56' : 'w-48'

  return (
    <div
      className={`my-5 flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 260 36"
        className={`${widthClass} h-auto drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`${gradId}-gold`} x1="0" y1="0" x2="260" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9b7f4a" />
            <stop offset="30%" stopColor="#efd497" />
            <stop offset="50%" stopColor="#d4af6a" />
            <stop offset="70%" stopColor="#efd497" />
            <stop offset="100%" stopColor="#9b7f4a" />
          </linearGradient>
          <radialGradient id={`${gradId}-pearl`} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fffaf0" />
            <stop offset="55%" stopColor="#dfd3be" />
            <stop offset="100%" stopColor="#9b8a70" />
          </radialGradient>
        </defs>

        {/* Left filigree scrollwork */}
        <path
          d="M114 18C104 18 98 11 89 11C81 11 76 17 70 17C62 17 58 12 49 12C40 12 35 18 24 18C15 18 9 18 4 18"
          stroke={`url(#${gradId}-gold)`}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M108 19C98 22 90 27 81 26C73 25 69 20 60 21C51 22 44 25 34 22C28 20 22 18 16 18"
          stroke={`url(#${gradId}-gold)`}
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.85"
        />
        {/* Left leaf accents */}
        <ellipse cx="95" cy="14" rx="4.5" ry="2.2" transform="rotate(-18 95 14)" fill={`url(#${gradId}-gold)`} />
        <ellipse cx="75" cy="22" rx="4" ry="2" transform="rotate(15 75 22)" fill={`url(#${gradId}-gold)`} />
        <ellipse cx="52" cy="14.5" rx="3.8" ry="1.8" transform="rotate(-12 52 14.5)" fill={`url(#${gradId}-gold)`} />
        <circle cx="85" cy="18" r="2.2" fill={`url(#${gradId}-pearl)`} />
        <circle cx="62" cy="16.5" r="1.8" fill={`url(#${gradId}-pearl)`} />
        <circle cx="38" cy="18" r="1.5" fill={`url(#${gradId}-pearl)`} />

        {/* Right filigree scrollwork (mirrored) */}
        <path
          d="M146 18C156 18 162 11 171 11C179 11 184 17 190 17C198 17 202 12 211 12C220 12 225 18 236 18C245 18 251 18 256 18"
          stroke={`url(#${gradId}-gold)`}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M152 19C162 22 170 27 179 26C187 25 191 20 200 21C209 22 216 25 226 22C232 20 238 18 244 18"
          stroke={`url(#${gradId}-gold)`}
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.85"
        />
        {/* Right leaf accents */}
        <ellipse cx="165" cy="14" rx="4.5" ry="2.2" transform="rotate(18 165 14)" fill={`url(#${gradId}-gold)`} />
        <ellipse cx="185" cy="22" rx="4" ry="2" transform="rotate(-15 185 22)" fill={`url(#${gradId}-gold)`} />
        <ellipse cx="208" cy="14.5" rx="3.8" ry="1.8" transform="rotate(12 208 14.5)" fill={`url(#${gradId}-gold)`} />
        <circle cx="175" cy="18" r="2.2" fill={`url(#${gradId}-pearl)`} />
        <circle cx="198" cy="16.5" r="1.8" fill={`url(#${gradId}-pearl)`} />
        <circle cx="222" cy="18" r="1.5" fill={`url(#${gradId}-pearl)`} />

        {/* Flanking mini pearl florets */}
        <circle cx="110" cy="18" r="4.5" fill={`url(#${gradId}-gold)`} opacity="0.45" />
        <circle cx="110" cy="18" r="2.8" fill={`url(#${gradId}-pearl)`} />
        <circle cx="150" cy="18" r="4.5" fill={`url(#${gradId}-gold)`} opacity="0.45" />
        <circle cx="150" cy="18" r="2.8" fill={`url(#${gradId}-pearl)`} />

        {/* Central pearl rosette medallion */}
        <circle cx="130" cy="18" r="13" fill="#171c2f" stroke={`url(#${gradId}-gold)`} strokeWidth="1.5" />
        <circle cx="130" cy="18" r="10.2" stroke={`url(#${gradId}-gold)`} strokeWidth="0.9" strokeDasharray="2 2" />
        {/* Rosette petals */}
        <circle cx="130" cy="10.8" r="2.1" fill={`url(#${gradId}-pearl)`} />
        <circle cx="130" cy="25.2" r="2.1" fill={`url(#${gradId}-pearl)`} />
        <circle cx="122.8" cy="18" r="2.1" fill={`url(#${gradId}-pearl)`} />
        <circle cx="137.2" cy="18" r="2.1" fill={`url(#${gradId}-pearl)`} />
        <circle cx="125" cy="13" r="1.9" fill={`url(#${gradId}-pearl)`} />
        <circle cx="135" cy="13" r="1.9" fill={`url(#${gradId}-pearl)`} />
        <circle cx="125" cy="23" r="1.9" fill={`url(#${gradId}-pearl)`} />
        <circle cx="135" cy="23" r="1.9" fill={`url(#${gradId}-pearl)`} />
        <circle cx="130" cy="18" r="3.4" fill={`url(#${gradId}-gold)`} />
        <circle cx="130" cy="18" r="2" fill={`url(#${gradId}-pearl)`} />
      </svg>
    </div>
  )
}
