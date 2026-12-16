import { Users } from 'lucide-react'
import { ArchFrame } from '../common'

/**
 * Decorative cusped-arch family portrait frame matching the Sheesh Mahal aesthetic.
 */
export function FamilyPortraitCard({ src, alt, caption }) {
  return (
    <figure className="mx-auto mt-7 flex flex-col items-center">
      <ArchFrame
        variant="cusped"
        aspectClass="aspect-[3/4]"
        className="max-w-[265px]"
        innerClassName="bg-[radial-gradient(circle_at_top,rgba(212,175,106,0.14)_0%,var(--color-panel)_68%)]"
      >
        {src ? (
          <img
            src={src}
            alt={alt || 'Family portrait'}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center px-6 pt-12 text-center">
            <Users
              className="h-8 w-8 text-[var(--color-gold-muted)]"
              aria-hidden="true"
            />
            <p className="mt-3 font-serif-editorial text-sm italic text-[var(--color-text-muted)]">
              {alt || 'Family Portrait'}
            </p>
            <p className="tracked-caps mt-2 text-[0.6rem] text-[var(--color-text-subtle)]">
              Photo Placeholder
            </p>
          </div>
        )}
      </ArchFrame>

      {caption && (
        <figcaption className="mt-3 max-w-[32ch] font-serif-editorial text-sm italic text-[var(--color-text-muted)]">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
