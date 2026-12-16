import { useLanguage } from '../../context/useLanguage'
import { INVITATION_DATA } from '../../data/invitation'
import { OrnamentDivider, ScrollReveal, SectionContainer } from '../common'
import { InvitationArchCard } from './InvitationArchCard'

/**
 * Section C — Formal Invitation Card
 * Opens with a revered Ganesh Vandana blessing medallion above the royal tome card.
 */
export function InvitationCardSection() {
  const { t } = useLanguage()
  const { couple, formalCard } = INVITATION_DATA

  return (
    <SectionContainer
      id="invitation-card"
      ariaLabelledBy="invitation-heading"
    >
      <ScrollReveal>
        {formalCard.ganeshaImage && (
          <div className="mx-auto mb-10 flex max-w-[340px] flex-col items-center text-center">
            <div
              className="relative h-44 w-44 sm:h-48 sm:w-48"
              style={{
                maskImage: 'radial-gradient(circle, black 62%, transparent 96%)',
                WebkitMaskImage: 'radial-gradient(circle, black 62%, transparent 96%)',
              }}
            >
              <img
                src={formalCard.ganeshaImage}
                alt="Lord Ganesha gold royal wedding blessing emblem"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </div>
            <p className="font-devanagari mt-2 text-sm tracking-wide text-[var(--color-gold-bright)]">
              {t.formalCard.invocation}
            </p>
            <p className="mt-1 font-serif-editorial text-sm italic text-[var(--color-text-muted)]">
              {t.formalCard.ganeshaBlessing}
            </p>
            <OrnamentDivider size="sm" className="mt-3 mb-0" />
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
