import { ExternalLink, Music } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { GoldButton } from '../common'

/**
 * External Spotify link — opens Spotify externally.
 */
export function ExternalMusicLink({ url }) {
  const { t } = useLanguage()
  if (!url) return null

  return (
    <GoldButton
      href={url}
      target="_blank"
      variant="outline"
      ariaLabel={t.music.spotifyButton}
      className="mt-4 w-full py-2.5 text-xs"
    >
      <Music className="h-3.5 w-3.5 text-[var(--color-gold)]" aria-hidden="true" />
      <span>{t.music.spotifyButton}</span>
      <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
    </GoldButton>
  )
}
