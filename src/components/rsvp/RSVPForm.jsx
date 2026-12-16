import { useMemo, useState } from 'react'
import { useLanguage } from '../../context/useLanguage'
import { CELEBRATION_EVENTS } from '../../data/events'
import { INVITATION_DATA } from '../../data/invitation'
import { EventAttendanceRow } from './EventAttendanceRow'
import { GuestNameInput } from './GuestNameInput'
import { WhatsAppSubmitButton } from './WhatsAppSubmitButton'

function buildWhatsAppMessage(guestName, counts, events, coupleCopy, guestWord) {
  const attendingLines = events
    .filter((ev) => (counts[ev.id] || 0) > 0)
    .map((ev) => `- ${ev.title} (${ev.dateLabel}): ${counts[ev.id]} ${guestWord}`)

  return [
    `Namaste! RSVP — ${coupleCopy.partnerOne} & ${coupleCopy.partnerTwo} (${coupleCopy.city}):`,
    `Name: ${guestName}`,
    '',
    'Events Attending:',
    ...attendingLines,
  ].join('\n')
}

/**
 * Interactive RSVP form composing a readable WhatsApp click-to-chat message.
 */
export function RSVPForm() {
  const { t } = useLanguage()
  const { rsvp } = INVITATION_DATA
  const maxGuests = rsvp.maxGuestsPerEvent || 6

  const localizedEvents = useMemo(
    () =>
      CELEBRATION_EVENTS.map((ev) => {
        const loc = t.celebrations.events[ev.id] || {}
        return {
          ...ev,
          title: loc.title || ev.title,
          hindiTitle: loc.subTitle || ev.hindiTitle,
          dateLabel: loc.dateLabel || ev.dateLabel,
          timeLabel: loc.timeLabel || ev.timeLabel,
        }
      }),
    [t.celebrations.events],
  )

  const [guestName, setGuestName] = useState('')
  const [counts, setCounts] = useState(() =>
    Object.fromEntries(CELEBRATION_EVENTS.map((ev) => [ev.id, 0])),
  )
  const [nameError, setNameError] = useState('')
  const [attendanceError, setAttendanceError] = useState('')
  const [composedPreview, setComposedPreview] = useState('')

  const totalGuestsSelected = useMemo(
    () => Object.values(counts).reduce((sum, val) => sum + val, 0),
    [counts],
  )

  const handleCountChange = (eventId, nextValue) => {
    const clamped = Math.max(0, Math.min(maxGuests, nextValue))
    setCounts((prev) => ({ ...prev, [eventId]: clamped }))
    if (attendanceError) {
      setAttendanceError('')
    }
  }

  const handleNameChange = (val) => {
    setGuestName(val)
    if (nameError && val.trim()) {
      setNameError('')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const trimmedName = guestName.trim()
    let hasError = false

    if (!trimmedName) {
      setNameError(t.rsvp.nameError)
      hasError = true
    } else {
      setNameError('')
    }

    if (totalGuestsSelected <= 0) {
      setAttendanceError(t.rsvp.attendanceError)
      hasError = true
    } else {
      setAttendanceError('')
    }

    if (hasError) return

    const message = buildWhatsAppMessage(
      trimmedName,
      counts,
      localizedEvents,
      t.couple,
      t.rsvp.guestWord,
    )
    setComposedPreview(message)

    const cleanPhone = (rsvp.whatsappPhone || '').replace(/\D/g, '')
    const encoded = encodeURIComponent(message)
    const waUrl = cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`

    window.open(waUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto mt-6 w-full max-w-[400px] rounded-sm border border-[var(--color-gold-border)] bg-[radial-gradient(circle_at_top,rgba(212,175,106,0.09)_0%,var(--color-panel)_75%)] p-5 shadow-[var(--shadow-card)] sm:p-6"
    >
      <GuestNameInput
        label={t.rsvp.nameLabel}
        placeholder={t.rsvp.namePlaceholder}
        value={guestName}
        onChange={handleNameChange}
        error={nameError}
      />

      <div className="mt-5">
        <p className="tracked-caps text-left text-[0.65rem] text-[var(--color-gold)]">
          {t.rsvp.attendanceLabel}
        </p>
        <div className="mt-2">
          {localizedEvents.map((ev) => (
            <EventAttendanceRow
              key={ev.id}
              event={ev}
              count={counts[ev.id] || 0}
              maxGuests={maxGuests}
              onChangeCount={handleCountChange}
            />
          ))}
        </div>
        {attendanceError && (
          <p
            role="alert"
            className="mt-2 text-left font-serif-editorial text-xs italic text-[#e58e7c]"
          >
            {attendanceError}
          </p>
        )}
      </div>

      <WhatsAppSubmitButton label={t.rsvp.submitButton} />

      {composedPreview && (
        <div
          role="status"
          className="mt-4 rounded-sm border border-[var(--color-gold-subtle)] bg-[var(--color-bg-midnight)] p-3 text-left"
        >
          <p className="tracked-caps text-[0.6rem] text-[var(--color-gold)]">
            {t.rsvp.previewTitle}
          </p>
          <pre className="mt-1.5 whitespace-pre-wrap font-serif-editorial text-xs leading-relaxed text-[var(--color-text-muted)]">
            {composedPreview}
          </pre>
          {!rsvp.whatsappPhone && (
            <p className="mt-2 font-serif-editorial text-[0.72rem] italic text-[var(--color-text-subtle)]">
              {t.rsvp.phoneHint}
            </p>
          )}
        </div>
      )}
    </form>
  )
}
