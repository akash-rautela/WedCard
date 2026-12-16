/**
 * Editorial section title with optional tracked uppercase eyebrow
 * and gold calligraphic script or classic serif heading.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  as = 'h2',
  variant = 'script',
  className = '',
}) {
  const HeadingTag = as

  const titleClasses =
    variant === 'script'
      ? 'font-script text-[var(--text-3xl)] leading-[1.15] text-[var(--color-gold)]'
      : 'font-serif-editorial text-[var(--text-2xl)] font-medium tracking-wide text-[var(--color-gold)]'

  return (
    <header className={`flex flex-col items-center text-center ${className}`}>
      {eyebrow && (
        <p className="tracked-caps mb-2 text-[var(--color-text-muted)]">
          {eyebrow}
        </p>
      )}
      <HeadingTag id={id} className={titleClasses}>
        {title}
      </HeadingTag>
      {subtitle && (
        <p className="mt-2 max-w-[34ch] font-serif-editorial text-[var(--text-base)] italic leading-relaxed text-[var(--color-text-muted)]">
          {subtitle}
        </p>
      )}
    </header>
  )
}
