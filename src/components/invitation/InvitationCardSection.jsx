import { useLanguage } from '../../context/useLanguage'
import { INVITATION_DATA } from '../../data/invitation'
import { OrnamentDivider, ScrollReveal, SectionContainer } from '../common'
import { InvitationArchCard } from './InvitationArchCard'

/**
 * Section C — Formal Invitation Card
 * Opens with a full-page colorful Ganesh Vandana blessing illustration before the tome card.
 */
export function InvitationCardSection() {
  const { t } = useLanguage()
  const { couple, formalCard } = INVITATION_DATA

  return (
    <SectionContainer
      id="invitation-card"
      ariaLabelledBy="invitation-heading"
      className="!pt-4 sm:!pt-6"
    >
      <ScrollReveal>
        {formalCard.ganeshaImage && (
          <div className="mx-auto mb-10 flex w-full max-w-[440px] flex-col items-center text-center">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-[var(--color-gold-border)] shadow-[var(--shadow-card)]">
              <img
                src={formalCard.ganeshaImage}
                alt="Colorful royal Lord Ganesha wedding blessing artwork"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <p className="font-devanagari mt-4 text-base font-medium tracking-wide text-[var(--color-gold-bright)] sm:text-lg">
              {t.formalCard.invocation}
            </p>
            <p className="mt-1 font-serif-editorial text-base italic text-[var(--color-text-muted)]">
              {t.formalCard.ganeshaBlessing}
            </p>
            <OrnamentDivider size="sm" className="mt-4 mb-0" />
          </div>
        )}

        <InvitationArchCard
          sealData={couple}
          coupleCopy={t.couple}
          formalCard={t.formalCard}
        />
      </ScrollReveal>
    </SectionContainer>
  )
}
