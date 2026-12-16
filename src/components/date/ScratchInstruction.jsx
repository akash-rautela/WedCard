import { useLanguage } from '../../context/useLanguage'

/**
 * Editorial scratch prompt that updates once all three date tiles are revealed.
 */
export function ScratchInstruction({ allRevealed }) {
  const { t } = useLanguage()

  return (
    <p
      aria-live="polite"
      className="mx-auto max-w-[34ch] font-serif-editorial text-[var(--text-base)] italic leading-relaxed text-[var(--color-text-muted)]"
    >
      {allRevealed ? t.dateReveal.instructionRevealed : t.dateReveal.instructionDefault}
    </p>
  )
}
