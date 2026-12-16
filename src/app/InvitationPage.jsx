import { useCallback, useEffect, useRef, useState } from 'react'
import { CelebrationTimeline } from '../components/celebrations'
import { LanguageToggleButton } from '../components/common'
import { DateRevealSection } from '../components/date'
import { DressCodeSection } from '../components/dress-code'
import { OurFamiliesSection } from '../components/families'
import { InvitationCardSection } from '../components/invitation'
import { FloatingAudioButton, MusicPlayer } from '../components/music'
import { OpeningScene } from '../components/opening'
import { Footer, RSVPSection } from '../components/rsvp'
import { OurStorySection } from '../components/story'
import {
  CountdownVenueSection,
  GettingThereSection,
} from '../components/venue'
import { useLanguage } from '../context/useLanguage'
import { INVITATION_DATA } from '../data/invitation'

/**
 * Invitation Page
 * - Locks page scroll until the ceremonial diya is lit.
 * - Starts background wedding music on open (with immediate first-gesture
 *   fallback if browser autoplay policy blocks unmuted playback) and keeps
 *   a floating pause/play button accessible on the side at all times.
 */
export function InvitationPage() {
  const { t } = useLanguage()
  const { music } = INVITATION_DATA
  const hasAudio = Boolean(music.audioSrc)

  const [isLit, setIsLit] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioStatus, setAudioStatus] = useState('')

  const audioRef = useRef(null)
  const userPausedRef = useRef(false)

  // Lock page scrolling until the diya has been lighted
  useEffect(() => {
    const html = document.documentElement
    const body = document.body

    if (!isLit) {
      window.scrollTo(0, 0)
      html.style.overflow = 'hidden'
      body.style.overflow = 'hidden'
    } else {
      html.style.overflow = ''
      body.style.overflow = ''
    }

    return () => {
      html.style.overflow = ''
      body.style.overflow = ''
    }
  }, [isLit])

  const attemptPlay = useCallback(async () => {
    const audio = audioRef.current
    if (!audio || !hasAudio || userPausedRef.current) return false
    try {
      await audio.play()
      return true
    } catch {
      return false
    }
  }, [hasAudio])

  // Attempt autoplay on initial open, falling back seamlessly to first user gesture
  useEffect(() => {
    if (!hasAudio) return

    let active = true
    const onFirstGesture = async () => {
      if (!active || userPausedRef.current) return
      const started = await attemptPlay()
      if (started) {
        window.removeEventListener('pointerdown', onFirstGesture)
        window.removeEventListener('keydown', onFirstGesture)
      }
    }

    attemptPlay().then((started) => {
      if (!active || started) return
      window.addEventListener('pointerdown', onFirstGesture, { passive: true })
      window.addEventListener('keydown', onFirstGesture, { passive: true })
    })

    return () => {
      active = false
      window.removeEventListener('pointerdown', onFirstGesture)
      window.removeEventListener('keydown', onFirstGesture)
    }
  }, [attemptPlay, hasAudio])

  const handleTogglePlay = useCallback(async () => {
    if (!hasAudio) {
      setAudioStatus(t.music.unavailable)
      return
    }
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      userPausedRef.current = true
      audio.pause()
      setAudioStatus('')
      return
    }

    userPausedRef.current = false
    setAudioStatus('')
    const started = await attemptPlay()
    if (!started) {
      setAudioStatus(t.music.errorPlay)
    }
  }, [attemptPlay, hasAudio, isPlaying, t.music.errorPlay, t.music.unavailable])

  const handleLightLamp = useCallback(() => {
    setIsLit((prev) => (prev ? prev : true))
    if (!userPausedRef.current) {
      attemptPlay()
    }
  }, [attemptPlay])

  return (
    <main
      className={
        isLit
          ? 'min-h-dvh w-full overflow-x-clip'
          : 'h-dvh w-full overflow-hidden touch-none'
      }
    >
      {hasAudio && (
        <audio
          ref={audioRef}
          src={music.audioSrc}
          loop
          preload="auto"
          onPlay={() => {
            setIsPlaying(true)
            setAudioStatus('')
          }}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          onError={() => {
            setIsPlaying(false)
            setAudioStatus(t.music.errorLoad)
          }}
        />
      )}

      {/* Persistent floating language toggle (हिं / EN) & Pause/Play audio control */}
      <LanguageToggleButton />
      <FloatingAudioButton isPlaying={isPlaying} onTogglePlay={handleTogglePlay} />

      {/* 1. Opening Scene — Palace + Diya */}
      <OpeningScene isLit={isLit} onLight={handleLightLamp} />

      {/* 2. Date Reveal — Scratch Card */}
      <DateRevealSection />

      {/* 3. Formal Invitation Card (Royal Tome Design) */}
      <InvitationCardSection />

      {/* 4. Our Story + Photo Gallery */}
      <OurStorySection />

      {/* 5. Celebration Timeline */}
      <CelebrationTimeline />

      {/* 6. Countdown + Venue */}
      <CountdownVenueSection />

      {/* 7. Getting There + Where to Stay */}
      <GettingThereSection />

      {/* 8. Dress Code */}
      <DressCodeSection />

      {/* 9. Our Families */}
      <OurFamiliesSection />

      {/* 10. Music Player */}
      <MusicPlayer
        isPlaying={isPlaying}
        hasAudio={hasAudio}
        statusMessage={audioStatus}
        onTogglePlay={handleTogglePlay}
      />

      {/* 11. RSVP */}
      <RSVPSection />

      {/* 12. Closing Footer */}
      <Footer />
    </main>
  )
}
