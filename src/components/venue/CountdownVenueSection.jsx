import { useLanguage } from '../../context/useLanguage'
import { INVITATION_DATA } from '../../data/invitation'
import {
  OrnamentDivider,
  ScrollReveal,
  SectionContainer,
  SectionHeading,
} from '../common'
import { VenueDetails } from './VenueDetails'
import { VenueHeroImage } from './VenueHeroImage'
import { WeddingCountdown } from './WeddingCountdown'

/**
 * Section F — Countdown + Venue
 */
export function CountdownVenueSection() {
  const { t } = useLanguage()
  const { date, venue } = INVITATION_DATA

  return (
    <SectionContainer id="countdown-venue" ariaLabelledBy="countdown-heading">
      <ScrollReveal>
        <SectionHeading
          id="countdown-heading"
          title={t.countdownVenue.heading}
          subtitle={t.countdownVenue.subtitle}
        />
        <OrnamentDivider />

        <WeddingCountdown isoTarget={date.isoTarget} />

        <VenueDetails
          name={t.countdownVenue.venueName}
          addressLine={t.countdownVenue.venueAddress}
          city={t.couple.city}
        />

        <VenueHeroImage
          src={venue.heroImage}
          venueName={t.countdownVenue.venueName}
          city={t.couple.city}
        />
      </ScrollReveal>
    </SectionContainer>
  )
}
