import { Pause, Play } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'

/**
 * Persistent floating gold Play/Pause control anchored on the right edge
 * below the language toggle pill.
 */
export function FloatingAudioButton({ isPlaying, onTogglePlay }) {
  const { t } = useLanguage()
  const label = isPlaying ? t.controls.pauseMusic : t.controls.playMusic

  return (
    <button
      type="button"
      onClick={onTogglePlay}
      aria-label={label}
      aria-pressed={isPlaying}
      title={label}
      className="fixed right-4 bottom-5 z-50 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[rgba(255,246,214,0.45)] bg-gradient-to-b from-[var(--color-gold-bright)] via-[var(--color-gold)] to-[var(--color-gold-muted)] text-[var(--color-bg-deep)] shadow-[0_8px_24px_rgba(0,0,0,0.65),0_0_20px_rgba(212,175,106,0.3)] transition-transform duration-200 hover:scale-105 active:scale-95"
    >
      {isPlaying ? (
        <Pause className="h-5 w-5 fill-current" aria-hidden="true" />
      ) : (
        <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
      )}
    </button>
  )
}
