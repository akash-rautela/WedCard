/**
 * Wedding date and venue footer inside the formal invitation tome card.
 */
export function InvitationCopy({ dateDisplay, venueLine }) {
  return (
    <div className="mt-6 flex flex-col items-center space-y-1 text-center">
      <p className="font-serif-editorial text-sm font-medium tracking-wide text-[var(--color-text-primary)] sm:text-[0.95rem]">
        {dateDisplay}
      </p>
      <p className="font-serif-editorial text-xs italic text-[var(--color-text-muted)] sm:text-sm">
        {venueLine}
      </p>
    </div>
  )
}
