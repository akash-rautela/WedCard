/**
 * Closing ceremonial family note in the footer.
 */
export function ClosingMessage({ quote }) {
  return (
    <p className="mt-5 max-w-[32ch] font-serif-editorial text-base italic leading-relaxed text-[var(--color-text-muted)]">
      {quote}
    </p>
  )
}
