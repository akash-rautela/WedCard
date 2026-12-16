import { Minus, Plus } from 'lucide-react'

/**
 * Accessible minus/plus stepper enforcing min 0 and configurable max guest count.
 */
export function GuestCountControl({
  eventTitle,
  count,
  min = 0,
  max = 6,
  onDecrement,
  onIncrement,
}) {
  return (
    <div className="flex items-center gap-2.5">
      <button
        type="button"
        onClick={onDecrement}
        disabled={count <= min}
        aria-label={`Decrease guest count for ${eventTitle}`}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--color-gold-border)] bg-[var(--color-bg-midnight)] text-[var(--color-gold-bright)] transition-colors hover:border-[var(--color-gold)] hover:bg-[rgba(212,175,106,0.12)] disabled:cursor-not-allowed disabled:opacity-35"
      >
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      <span
        aria-live="polite"
        aria-label={`${count} guests for ${eventTitle}`}
        className="w-6 text-center font-serif-editorial text-lg font-medium tabular-nums text-[var(--color-text-primary)]"
      >
        {count}
      </span>

      <button
        type="button"
        onClick={onIncrement}
        disabled={count >= max}
        aria-label={`Increase guest count for ${eventTitle}`}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--color-gold-border)] bg-[var(--color-bg-midnight)] text-[var(--color-gold-bright)] transition-colors hover:border-[var(--color-gold)] hover:bg-[rgba(212,175,106,0.12)] disabled:cursor-not-allowed disabled:opacity-35"
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  )
}
