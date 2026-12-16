import { ScrollReveal } from '../common'

/**
 * Single story milestone / editorial narrative block with gentle scroll reveal.
 */
export function StoryMilestone({ label, text, delay = 0 }) {
  return (
    <ScrollReveal delay={delay} yOffset={16}>
      <article className="mx-auto max-w-[36ch] text-center">
        {label && (
          <p className="tracked-caps text-[0.7rem] text-[var(--color-gold)]">
            {label}
          </p>
        )}
        <p className="mt-2 font-serif-editorial text-[1.08rem] leading-relaxed text-[var(--color-text-muted)]">
          {text}
        </p>
      </article>
    </ScrollReveal>
  )
}
