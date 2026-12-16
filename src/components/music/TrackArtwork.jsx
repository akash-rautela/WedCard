import { Music2 } from 'lucide-react'

/**
 * Compact square album / motif artwork for the wedding soundtrack card.
 */
export function TrackArtwork({ src, title, isPlaying }) {
  return (
    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-sm border border-[var(--color-gold-border)] bg-[radial-gradient(circle_at_center,rgba(212,175,106,0.18)_0%,#090c16_78%)] shadow-[var(--shadow-gold-glow)]">
      {src ? (
        <img
          src={src}
          alt={title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-[var(--color-gold-border)] ${
              isPlaying ? 'animate-pulse' : ''
            }`}
          >
            <Music2 className="h-5 w-5 text-[var(--color-gold-bright)]" aria-hidden="true" />
          </div>
        </div>
      )}
    </div>
  )
}
