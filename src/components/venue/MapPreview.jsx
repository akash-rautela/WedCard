import { useState } from 'react'
import { useLanguage } from '../../context/useLanguage'

/**
 * Stylized dark slate map preview matching the reference ("Show the map" pill).
 */
export function MapPreview({ venueName, addressLine, mapEmbedUrl }) {
  const { t } = useLanguage()
  const [showLiveMap, setShowLiveMap] = useState(false)

  return (
    <div className="mx-auto mt-6 w-full max-w-[380px] overflow-hidden rounded-md border border-[rgba(212,175,106,0.22)] bg-[#35353f] shadow-[var(--shadow-card)]">
      {showLiveMap && mapEmbedUrl ? (
        <div className="relative aspect-[5/4] w-full bg-[#1a1820]">
          <iframe
            title={venueName}
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
            allowFullScreen
          />
          <button
            type="button"
            onClick={() => setShowLiveMap(false)}
            className="absolute top-2.5 right-2.5 cursor-pointer rounded-full border border-[var(--color-gold-border)] bg-[rgba(11,10,15,0.88)] px-3 py-1 font-serif-editorial text-xs italic text-[var(--color-gold-bright)] shadow-md hover:bg-[var(--color-bg-deep)]"
          >
            {t.travel.hideMap}
          </button>
        </div>
      ) : (
        <div className="relative flex aspect-[5/4] w-full flex-col items-center justify-center overflow-hidden bg-[#3a3a45] px-6 text-center">
          <svg
            viewBox="0 0 380 300"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <path d="M-10 95 Q110 75 195 110 T395 102" fill="none" stroke="rgba(212, 175, 106, 0.2)" strokeWidth="4" />
            <path d="M40 -10 Q68 120 45 210 T70 315" fill="none" stroke="rgba(212, 175, 106, 0.16)" strokeWidth="3" />
            <path d="M175 -10 Q145 115 210 190 T285 315" fill="none" stroke="rgba(212, 175, 106, 0.22)" strokeWidth="3.5" />
            <path d="M-10 218 Q130 190 245 235 T395 215" fill="none" stroke="rgba(212, 175, 106, 0.15)" strokeWidth="2.5" />
            <path d="M278 -10 Q255 110 310 195 T345 315" fill="none" stroke="rgba(212, 175, 106, 0.14)" strokeWidth="2" />
            <circle cx="235" cy="255" r="75" fill="none" stroke="rgba(212, 175, 106, 0.14)" strokeWidth="3" />
          </svg>

          <svg
            viewBox="0 0 32 42"
            className="relative z-10 h-8 w-6 drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]"
            aria-hidden="true"
          >
            <path
              d="M16 2 C8.8 2 3 7.8 3 15 C3 24.5 16 40 16 40 C16 40 29 24.5 29 15 C29 7.8 23.2 2 16 2 Z"
              fill="#e3c073"
            />
          </svg>

          {mapEmbedUrl ? (
            <button
              type="button"
              onClick={() => setShowLiveMap(true)}
              aria-label={`${t.travel.showMap}: ${venueName}`}
              className="relative z-10 mt-4 cursor-pointer rounded-full border border-[var(--color-gold-border)] bg-[#14121a] px-6 py-2 font-serif-editorial text-sm italic text-[var(--color-gold-bright)] shadow-[0_6px_18px_rgba(0,0,0,0.5)] transition-all hover:border-[var(--color-gold)] hover:bg-[#1d1a26]"
            >
              {t.travel.showMap}
            </button>
          ) : (
            <p className="relative z-10 mt-3 max-w-[26ch] font-serif-editorial text-sm text-[var(--color-text-primary)]">
              {addressLine}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
