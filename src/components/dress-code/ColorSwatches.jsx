/**
 * Color swatches with both visual color disc and accessible text color name.
 */
export function ColorSwatches({ swatches }) {
  return (
    <ul className="mt-3 flex flex-wrap items-center justify-center gap-4">
      {swatches.map((swatch) => (
        <li key={swatch.name} className="flex flex-col items-center gap-1.5">
          <span
            aria-hidden="true"
            className="h-7 w-7 rounded-full border border-[var(--color-gold-border)] shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
            style={{ backgroundColor: swatch.hex }}
          />
          <span className="font-serif-editorial text-xs text-[var(--color-text-muted)]">
            {swatch.name}
          </span>
        </li>
      ))}
    </ul>
  )
}
