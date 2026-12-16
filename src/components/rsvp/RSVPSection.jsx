import { useLanguage } from '../../context/useLanguage'
import {
  OrnamentDivider,
  ScrollReveal,
  SectionContainer,
  SectionHeading,
} from '../common'
import { RSVPForm } from './RSVPForm'

/**
 * Section K — RSVP
 */
export function RSVPSection() {
  const { t } = useLanguage()

  return (
    <SectionContainer id="rsvp" ariaLabelledBy="rsvp-heading">
      <ScrollReveal>
        <SectionHeading
          id="rsvp-heading"
          title={t.rsvp.heading}
          subtitle={t.rsvp.subcopy}
        />
        <OrnamentDivider />
        <RSVPForm />
      </ScrollReveal>
    </SectionContainer>
  )
}
