import { GuestCountControl } from './GuestCountControl'

/**
 * Single event attendance row pairing celebration details with guest counter.
 */
export function EventAttendanceRow({
  event,
  count,
  maxGuests,
  onChangeCount,
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[var(--color-gold-subtle)] py-3.5 last:border-b-0">
      <div className="min-w-0 text-left">
        <p className="font-serif-editorial text-lg font-medium leading-tight text-[var(--color-text-primary)]">
          {event.title}{' '}
          {event.hindiTitle && (
            <span className="font-devanagari text-xs text-[var(--color-gold)]">
              {event.hindiTitle}
            </span>
          )}
        </p>
        <p className="tracked-caps mt-1 text-[0.6rem] text-[var(--color-text-muted)]">
          {event.dateLabel} · {event.timeLabel}
        </p>
      </div>

      <GuestCountControl
        eventTitle={event.title}
        count={count}
        min={0}
        max={maxGuests}
        onDecrement={() => onChangeCount(event.id, Math.max(0, count - 1))}
        onIncrement={() => onChangeCount(event.id, Math.min(maxGuests, count + 1))}
      />
    </div>
  )
}
