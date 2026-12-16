import { ChevronLeft, ChevronRight } from 'lucide-react'

/**
 * Accessible previous/next controls and dot indicators for the couple gallery.
 */
export function GalleryNavigation({
  total,
  activeIndex,
  onPrev,
  onNext,
  onSelect,
}) {
  if (total <= 1) {
    return null
  }

  return (
    <div className="mt-5 flex items-center justify-center gap-4">
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous couple photograph"
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-gold-border)] bg-[var(--color-panel)] text-[var(--color-gold-bright)] transition-colors hover:border-[var(--color-gold)] hover:bg-[rgba(212,175,106,0.14)]"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="flex items-center gap-2" role="tablist" aria-label="Gallery slides">
        {Array.from({ length: total }).map((_, idx) => {
          const isCurrent = idx === activeIndex
          return (
            <button
              key={`dot-${idx}`}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`View photo ${idx + 1} of ${total}`}
              onClick={() => onSelect(idx)}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                isCurrent
                  ? 'w-5 bg-[var(--color-gold-bright)]'
                  : 'w-2 bg-[var(--color-gold-subtle)] hover:bg-[var(--color-gold-muted)]'
              }`}
            />
          )
        })}
      </div>

      <button
        type="button"
        onClick={onNext}
        aria-label="Next couple photograph"
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-gold-border)] bg-[var(--color-panel)] text-[var(--color-gold-bright)] transition-colors hover:border-[var(--color-gold)] hover:bg-[rgba(212,175,106,0.14)]"
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  )
}
