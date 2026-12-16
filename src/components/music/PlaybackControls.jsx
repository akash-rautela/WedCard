import { Pause, Play, SkipBack, SkipForward } from 'lucide-react'

/**
 * Accessible playback controls for play/pause and optional multi-track navigation.
 */
export function PlaybackControls({
  isPlaying,
  hasAudio,
  hasMultipleTracks,
  onTogglePlay,
  onPrev,
  onNext,
}) {
  return (
    <div className="flex items-center gap-2.5">
      {hasMultipleTracks && (
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous track"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-gold-subtle)] bg-[var(--color-bg-midnight)] text-[var(--color-gold)] transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold-bright)]"
        >
          <SkipBack className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause wedding soundtrack' : 'Play wedding soundtrack'}
        aria-pressed={isPlaying}
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-gradient-to-b from-[var(--color-gold-bright)] via-[var(--color-gold)] to-[var(--color-gold-muted)] text-[var(--color-bg-deep)] shadow-[var(--shadow-gold-glow)] transition-transform hover:brightness-110 active:scale-95 disabled:opacity-50"
        title={hasAudio ? undefined : 'Audio file pending client upload'}
      >
        {isPlaying ? (
          <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
        ) : (
          <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
        )}
      </button>

      {hasMultipleTracks && (
        <button
          type="button"
          onClick={onNext}
          aria-label="Next track"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-gold-subtle)] bg-[var(--color-bg-midnight)] text-[var(--color-gold)] transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold-bright)]"
        >
          <SkipForward className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
