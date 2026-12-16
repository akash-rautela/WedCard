/**
 * Venue name and address hierarchy rendered above the wide palace photograph.
 */
export function VenueDetails({ name, addressLine, city }) {
  return (
    <div className="mt-8 flex flex-col items-center text-center">
      <h3 className="font-serif-editorial text-xl font-medium text-[var(--color-text-primary)] sm:text-2xl">
        {name}
      </h3>
      <p className="mt-1.5 max-w-[28ch] font-serif-editorial text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
        {addressLine || city}
      </p>
    </div>
  )
}
