import { useLanguage } from '../../context/useLanguage'
import { INVITATION_DATA } from '../../data/invitation'
import {
  OrnamentDivider,
  ScrollReveal,
  SectionContainer,
  SectionHeading,
} from '../common'
import { FamilyIntroduction } from './FamilyIntroduction'
import { FamilyPortraitCard } from './FamilyPortraitCard'

/**
 * Section I — Our Families
 */
export function OurFamiliesSection() {
  const { t } = useLanguage()
  const { families } = INVITATION_DATA

  return (
    <SectionContainer id="families" ariaLabelledBy="families-heading">
      <ScrollReveal>
        <SectionHeading id="families-heading" title={t.families.heading} />
        <OrnamentDivider />

        <FamilyIntroduction
          intro={t.families.intro}
          parentsBride={t.families.parentsBride}
          parentsGroom={t.families.parentsGroom}
        />

        <FamilyPortraitCard
          src={families.portraitSrc}
          alt={t.families.portraitAlt}
          caption={t.families.closingQuote}
        />
      </ScrollReveal>
    </SectionContainer>
  )
}
