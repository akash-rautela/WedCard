/**
 * Full-width editorial venue photograph blending gently into the midnight backdrop,
 * matching the Lake Pichola reference layout.
 */
export function VenueHeroImage({ src, venueName, city }) {
  if (!src) return null

  return (
    <figure className="relative mx-auto mt-6 w-full max-w-[460px] overflow-hidden rounded-sm">
      <img
        src={src}
        alt={`${venueName}, ${city}`}
        loading="lazy"
        decoding="async"
        className="aspect-[16/10] w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,10,15,0.35) 0%, transparent 18%, transparent 82%, rgba(11,10,15,0.45) 100%)',
        }}
      />
    </figure>
  )
}
