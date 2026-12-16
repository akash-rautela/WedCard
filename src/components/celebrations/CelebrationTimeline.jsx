import { useLanguage } from '../../context/useLanguage'
import { CELEBRATION_EVENTS } from '../../data/events'
import {
  OrnamentDivider,
  ScrollReveal,
  SectionContainer,
  SectionHeading,
} from '../common'
import { TimelineEvent } from './TimelineEvent'
import { TimelineTrack } from './TimelineTrack'

/**
 * Section E — Celebration Timeline
 */
export function CelebrationTimeline() {
  const { t } = useLanguage()

  return (
    <SectionContainer id="celebrations" ariaLabelledBy="celebrations-heading">
      <ScrollReveal>
        <SectionHeading id="celebrations-heading" title={t.celebrations.heading} />
        <OrnamentDivider />
      </ScrollReveal>

      <TimelineTrack>
        {CELEBRATION_EVENTS.map((event, idx) => {
          const localized = t.celebrations.events[event.id] || {}
          const mergedEvent = {
            ...event,
            dateLabel: localized.dateLabel || event.dateLabel,
            timeLabel: localized.timeLabel || event.timeLabel,
            title: localized.title || event.title,
            hindiTitle: localized.subTitle || event.hindiTitle,
            venue: localized.venue || event.venue,
            description: localized.description || event.description,
          }
          return (
            <TimelineEvent key={event.id} event={mergedEvent} index={idx} />
          )
        })}
      </TimelineTrack>
    </SectionContainer>
  )
}
