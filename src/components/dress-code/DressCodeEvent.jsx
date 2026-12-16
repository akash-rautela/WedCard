import { ColorSwatches } from './ColorSwatches'

/**
 * Event-wise dress code card with attire guidance and named color swatches.
 */
export function DressCodeEvent({ item }) {
  return (
    <article className="mx-auto w-full max-w-[390px] rounded-sm border border-[var(--color-gold-subtle)] bg-[var(--color-panel)] px-5 py-4 text-center shadow-[var(--shadow-gold-glow)]">
      <h3 className="tracked-caps text-[0.72rem] text-[var(--color-gold-bright)]">
        {item.eventName}
      </h3>
      <p className="mt-2 font-serif-editorial text-[0.98rem] leading-relaxed text-[var(--color-text-muted)]">
        {item.guidance}
      </p>
      <ColorSwatches swatches={item.swatches} />
    </article>
  )
}
