/**
 * Concise celebration description beneath the event venue line.
 */
export function EventDescription({ text, align = 'left' }) {
  if (!text) return null

  return (
    <p
      className={`mt-1.5 max-w-[22ch] font-serif-editorial text-xs leading-relaxed text-[var(--color-text-muted)] sm:text-[0.82rem] ${
        align === 'right' ? 'ml-auto text-right' : 'mr-auto text-left'
      }`}
    >
      {text}
    </p>
  )
}
