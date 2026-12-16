/**
 * Accommodation block matching reference layout.
 */
export function AccommodationInfo({ label = 'Where to stay', stayTitle, stayNote }) {
  return (
    <div className="mx-auto mt-10 max-w-[34ch] text-center">
      <p className="tracked-caps text-[0.7rem] text-[var(--color-text-muted)]">
        {label}
      </p>
      <p className="mt-3 font-serif-editorial text-lg font-semibold text-[var(--color-text-primary)]">
        {stayTitle}
      </p>
      <p className="mt-1 font-serif-editorial text-[1.04rem] leading-relaxed text-[var(--color-text-muted)]">
        {stayNote}
      </p>
    </div>
  )
}
