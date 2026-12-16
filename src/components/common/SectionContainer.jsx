/**
 * Centered editorial section wrapper enforcing mobile-first max width,
 * consistent vertical rhythm, and zero horizontal overflow.
 */
export function SectionContainer({
  id,
  ariaLabelledBy,
  children,
  className = '',
  fullBleed = false,
}) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`relative w-full overflow-x-clip ${
        fullBleed ? '' : 'py-[var(--section-py)] px-[var(--section-px)]'
      } ${className}`}
    >
      {fullBleed ? (
        children
      ) : (
        <div className="mx-auto w-full max-w-[var(--max-width-content)] text-center">
          {children}
        </div>
      )}
    </section>
  )
}
