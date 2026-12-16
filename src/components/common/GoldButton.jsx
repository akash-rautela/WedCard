/**
 * Ceremonial antique-gold button / link primitive.
 */
export function GoldButton({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'outline',
  className = '',
  disabled = false,
  target,
  rel,
  ariaLabel,
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 font-serif-editorial text-sm tracking-[0.18em] uppercase transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'

  const variantClasses =
    variant === 'solid'
      ? 'bg-gradient-to-b from-[var(--color-gold-bright)] via-[var(--color-gold)] to-[var(--color-gold-muted)] text-[var(--color-bg-deep)] font-semibold shadow-[var(--shadow-gold-glow)] hover:brightness-110'
      : 'border border-[var(--color-gold-border)] bg-[rgba(17,21,36,0.72)] text-[var(--color-gold-bright)] hover:border-[var(--color-gold)] hover:bg-[rgba(212,175,106,0.12)] shadow-[var(--shadow-gold-glow)]'

  const combined = `${baseClasses} ${variantClasses} ${className}`

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
        aria-label={ariaLabel}
        className={combined}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={combined}
    >
      {children}
    </button>
  )
}
