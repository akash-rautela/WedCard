import { useLanguage } from '../../context/useLanguage'
import { INVITATION_DATA } from '../../data/invitation'
import { EventDescription } from './EventDescription'

/**
 * Generates and downloads a valid .ics calendar invite in IST (+05:30)
 * so guests can save the ceremony to Google, Apple, or Android Calendar.
 */
function downloadCalendarInvite(event) {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//WedCard//Sheesh Mahal Invitation//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}@wedcard.local`,
    `DTSTART;TZID=Asia/Kolkata:${event.calendarStart}`,
    `DTEND;TZID=Asia/Kolkata:${event.calendarEnd}`,
    `SUMMARY:${event.title} (${INVITATION_DATA.couple.partnerOne} & ${INVITATION_DATA.couple.partnerTwo})`,
    `LOCATION:${event.venue}, ${INVITATION_DATA.venue.name}, ${INVITATION_DATA.couple.city}`,
    `DESCRIPTION:${event.description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${event.id}.ics`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * Event metadata block matching the reference timeline typography:
 * tracked date, colored script time, English + Devanagari title,
 * italic venue, short description, and underlined gold calendar action.
 */
export function EventMeta({ event, align = 'left' }) {
  const { t, isHindi } = useLanguage()
  const alignClass =
    align === 'right' ? 'items-end text-right' : 'items-start text-left'

  return (
    <div className={`flex flex-col ${alignClass}`}>
      <p className="tracked-caps text-[0.62rem] tracking-[0.22em] text-[var(--color-text-muted)] sm:text-[0.68rem]">
        {event.dateLabel}
      </p>

      <p
        className="font-script mt-1 text-[1.65rem] leading-none sm:text-[1.9rem]"
        style={{ color: event.timeAccentVar }}
      >
        {event.timeLabel}
      </p>

      <h3 className="mt-1.5 font-serif-editorial text-xl font-medium leading-tight text-[var(--color-text-primary)] sm:text-2xl">
        {event.title}
      </h3>

      {event.hindiTitle && (
        <p
          className={`${
            isHindi ? 'font-serif-editorial italic' : 'font-devanagari'
          } mt-0.5 text-xs text-[var(--color-gold)] sm:text-sm`}
        >
          {event.hindiTitle}
        </p>
      )}

      <p className="mt-1.5 font-serif-editorial text-sm font-medium italic leading-snug text-[var(--color-text-primary)] sm:text-base">
        {event.venue}
      </p>

      <EventDescription text={event.description} align={align} />

      <button
        type="button"
        onClick={() => downloadCalendarInvite(event)}
        aria-label={`${t.celebrations.addToCalendar}: ${event.title}`}
        className="mt-2.5 cursor-pointer font-serif-editorial text-sm font-medium italic text-[var(--color-gold-bright)] underline decoration-[var(--color-gold-border)] underline-offset-4 transition-colors hover:text-[var(--color-gold)]"
      >
        {t.celebrations.addToCalendar}
      </button>
    </div>
  )
}
