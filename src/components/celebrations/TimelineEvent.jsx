import { motion, useReducedMotion } from 'framer-motion'
import { EventMeta } from './EventMeta'
import { TimelineEventImage } from './TimelineEventImage'

/**
 * Single row on the alternating vertical timeline:
 * even index -> arch image on left, meta on right
 * odd index  -> meta on left, arch image on right
 * Center diamond marker sits directly on the gold vertical spine.
 */
export function TimelineEvent({ event, index }) {
  const prefersReduced = useReducedMotion()
  const isImageLeft = index % 2 === 0

  return (
    <motion.article
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: prefersReduced ? 0.1 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative grid grid-cols-[1fr_24px_1fr] items-center gap-2 sm:grid-cols-[1fr_32px_1fr] sm:gap-5"
    >
      {/* Left column */}
      <div className="flex justify-end">
        {isImageLeft ? (
          <TimelineEventImage
            eventId={event.id}
            imageSrc={event.imageSrc}
            imageAlt={event.imageAlt}
          />
        ) : (
          <EventMeta event={event} align="right" />
        )}
      </div>

      {/* Center diamond outline marker */}
      <div className="relative z-10 flex items-center justify-center" aria-hidden="true">
        <span className="h-3 w-3 rotate-45 border border-[var(--color-gold)] bg-[var(--color-bg-deep)] shadow-[0_0_10px_rgba(212,175,106,0.45)]" />
      </div>

      {/* Right column */}
      <div className="flex justify-start">
        {isImageLeft ? (
          <EventMeta event={event} align="left" />
        ) : (
          <TimelineEventImage
            eventId={event.id}
            imageSrc={event.imageSrc}
            imageAlt={event.imageAlt}
          />
        )}
      </div>
    </motion.article>
  )
}
