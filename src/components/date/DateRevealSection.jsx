import { useLanguage } from '../../context/useLanguage'
import {
  OrnamentDivider,
  ScrollReveal,
  SectionContainer,
  SectionHeading,
} from '../common'
import { ScratchDateCard } from './ScratchDateCard'

/**
 * Section B — Date Reveal (Scratch Card)
 */
export function DateRevealSection() {
  const { t } = useLanguage()

  return (
    <SectionContainer
      id="date-reveal"
      ariaLabelledBy="date-heading"
      className="!pb-4 sm:!pb-6"
    >
      <ScrollReveal>
        <SectionHeading id="date-heading" title={t.dateReveal.heading} />
        <OrnamentDivider />
        <ScratchDateCard />
      </ScrollReveal>
    </SectionContainer>
  )
}
