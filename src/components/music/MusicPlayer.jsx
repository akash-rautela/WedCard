import { useLanguage } from '../../context/useLanguage'
import { INVITATION_DATA } from '../../data/invitation'
import {
  OrnamentDivider,
  ScrollReveal,
  SectionContainer,
  SectionHeading,
} from '../common'
import { ExternalMusicLink } from './ExternalMusicLink'
import { PlaybackControls } from './PlaybackControls'
import { TrackArtwork } from './TrackArtwork'

/**
 * Section J — Music Player
 * Shares playback state with the floating side audio button.
 */
export function MusicPlayer({
  isPlaying,
  hasAudio,
  statusMessage,
  onTogglePlay,
}) {
  const { t } = useLanguage()
  const { music } = INVITATION_DATA

  return (
    <SectionContainer id="music-player" ariaLabelledBy="music-heading">
      <ScrollReveal>
        <SectionHeading id="music-heading" title={t.music.heading} />
        <OrnamentDivider size="sm" />

        <div className="mx-auto mt-5 w-full max-w-[380px] rounded-sm border border-[var(--color-gold-border)] bg-[radial-gradient(circle_at_top,rgba(212,175,106,0.1)_0%,var(--color-panel)_75%)] p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between gap-4 text-left">
            <div className="flex min-w-0 items-center gap-3.5">
              <TrackArtwork
                src={music.artworkSrc}
                title={t.music.title}
                isPlaying={isPlaying}
              />
              <div className="min-w-0">
                <p className="truncate font-serif-editorial text-lg font-medium text-[var(--color-text-primary)]">
                  {t.music.title}
                </p>
                <p className="truncate font-serif-editorial text-sm italic text-[var(--color-text-muted)]">
                  {t.music.artist}
                </p>
              </div>
            </div>

            <PlaybackControls
              isPlaying={isPlaying}
              hasAudio={hasAudio}
              hasMultipleTracks={false}
              onTogglePlay={onTogglePlay}
            />
          </div>

          {statusMessage && (
            <p
              role="status"
              className="mt-3 text-left font-serif-editorial text-xs italic text-[var(--color-gold)]"
            >
              {statusMessage}
            </p>
          )}

          <ExternalMusicLink url={music.spotifyUrl} />
        </div>
      </ScrollReveal>
    </SectionContainer>
  )
}
