import { useCallback, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { OrnamentDivider, SectionHeading } from '../common'
import { ArchPhotoFrame } from './ArchPhotoFrame'
import { GalleryNavigation } from './GalleryNavigation'

const AUTO_ADVANCE_MS = 3800
const SWIPE_THRESHOLD = 40

/**
 * True infinite forward-looping horizontal peek carousel ("Us, so far"):
 * moving past the last image slides forward seamlessly into a cloned first
 * image, then silently resets the track position with zero backward rewind.
 */
export function CouplePhotoGallery({ heading, swipeHint = 'Swipe to see more', photos }) {
  const total = photos?.length ?? 0
  const [trackIndex, setTrackIndex] = useState(1)
  const [instantReset, setInstantReset] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const prefersReduced = useReducedMotion()

  const activeIndex = total > 0 ? (((trackIndex - 1) % total) + total) % total : 0

  // Extended circular track: [last, ...all, first, second]
  const extendedPhotos =
    total > 1
      ? [
          { ...photos[total - 1], _trackKey: `prev-${photos[total - 1].id}` },
          ...photos.map((p) => ({ ...p, _trackKey: p.id })),
          { ...photos[0], _trackKey: `next-0-${photos[0].id}` },
          { ...photos[1 % total], _trackKey: `next-1-${photos[1 % total].id}` },
        ]
      : (photos ?? []).map((p) => ({ ...p, _trackKey: p.id }))

  const handleNext = useCallback(() => {
    if (total <= 1 || trackIndex >= total + 1) return
    setInstantReset(false)
    setTrackIndex((prev) => prev + 1)
  }, [total, trackIndex])

  const handlePrev = useCallback(() => {
    if (total <= 1 || trackIndex <= 0) return
    setInstantReset(false)
    setTrackIndex((prev) => prev - 1)
  }, [total, trackIndex])

  const handleSelect = useCallback(
    (idx) => {
      if (total <= 1) return
      setInstantReset(false)
      setTrackIndex(idx + 1)
    },
    [total],
  )

  const handleSlideComplete = useCallback(() => {
    if (total <= 1) return
    if (trackIndex >= total + 1) {
      setInstantReset(true)
      setTrackIndex(1)
    } else if (trackIndex <= 0) {
      setInstantReset(true)
      setTrackIndex(total)
    }
  }, [total, trackIndex])

  // Auto-advance forward continuously every AUTO_ADVANCE_MS
  useEffect(() => {
    if (total <= 1 || isPaused || prefersReduced) return
    const timer = window.setInterval(() => {
      setInstantReset(false)
      setTrackIndex((prev) => (prev >= total + 1 ? 1 : prev + 1))
    }, AUTO_ADVANCE_MS)
    return () => window.clearInterval(timer)
  }, [isPaused, prefersReduced, total])

  if (total === 0) {
    return null
  }

  return (
    <div
      className="mt-12 flex flex-col items-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      {heading && (
        <>
          <SectionHeading title={heading} />
          <OrnamentDivider />
        </>
      )}

      {/* Horizontal infinite peek carousel viewport */}
      <div className="mt-4 w-full max-w-[440px] overflow-hidden pl-4 sm:pl-6">
        <motion.div
          animate={{ x: `-${total > 1 ? trackIndex * 74 : 0}%` }}
          transition={
            instantReset || prefersReduced
              ? { duration: 0 }
              : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
          }
          onAnimationComplete={handleSlideComplete}
          drag={total > 1 ? 'x' : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={(_, info) => {
            if (info.offset.x < -SWIPE_THRESHOLD) {
              handleNext()
            } else if (info.offset.x > SWIPE_THRESHOLD) {
              handlePrev()
            }
          }}
          className="flex cursor-grab touch-pan-y active:cursor-grabbing"
        >
          {extendedPhotos.map((photo, idx) => (
            <div
              key={photo._trackKey}
              className={`w-[74%] shrink-0 pr-4 ${
                instantReset ? '' : 'transition-opacity duration-500'
              }`}
              style={{
                opacity: total <= 1 || idx === trackIndex ? 1 : 0.72,
              }}
            >
              <ArchPhotoFrame
                src={photo.src}
                alt={photo.alt}
                caption={photo.caption}
              />
            </div>
          ))}
        </motion.div>
      </div>

      <p className="mt-4 font-serif-editorial text-xs italic text-[var(--color-text-muted)]">
        {swipeHint}
      </p>

      <GalleryNavigation
        total={total}
        activeIndex={activeIndex}
        onPrev={handlePrev}
        onNext={handleNext}
        onSelect={handleSelect}
      />
    </div>
  )
}
