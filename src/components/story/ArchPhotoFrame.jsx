import { ImageIcon } from 'lucide-react'
import { ArchFrame } from '../common'

/**
 * Ornate cusped-arch portrait container preventing image stretching
 * and showing an editorial palace placeholder when a photo asset is pending.
 */
export function ArchPhotoFrame({ src, alt, caption, className = '' }) {
  return (
    <figure className={`flex w-full flex-col items-center ${className}`}>
      <ArchFrame
        variant="cusped"
        aspectClass="aspect-[3/4]"
        className="w-full"
        innerClassName="bg-[radial-gradient(circle_at_top,rgba(212,175,106,0.12)_0%,var(--color-panel)_70%)]"
      >
        {src ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center px-6 pt-12 text-center">
            <ImageIcon
              className="h-8 w-8 text-[var(--color-gold-muted)]"
              aria-hidden="true"
            />
            <p className="mt-3 font-serif-editorial text-sm italic text-[var(--color-text-muted)]">
              {alt || caption}
            </p>
            <p className="tracked-caps mt-2 text-[0.6rem] text-[var(--color-text-subtle)]">
              Photo Placeholder
            </p>
          </div>
        )}
      </ArchFrame>

      {caption && (
        <figcaption className="mt-3 px-2 font-serif-editorial text-sm italic text-[var(--color-text-muted)]">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
