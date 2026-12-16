import { useLanguage } from '../../context/useLanguage'
import { INVITATION_DATA } from '../../data/invitation'
import {
  OrnamentDivider,
  ScrollReveal,
  SectionContainer,
  SectionHeading,
} from '../common'
import { AccommodationInfo } from './AccommodationInfo'
import { GoogleMapsButton } from './GoogleMapsButton'
import { MapPreview } from './MapPreview'
import { TravelDirections } from './TravelDirections'

/**
 * Section G — Getting There + Where to Stay
 */
export function GettingThereSection() {
  const { t } = useLanguage()
  const { venue } = INVITATION_DATA

  return (
    <SectionContainer id="getting-there" ariaLabelledBy="travel-heading">
      <ScrollReveal>
        <SectionHeading id="travel-heading" title={t.travel.heading} />
        <OrnamentDivider />

        <MapPreview
          venueName={t.countdownVenue.venueName}
          addressLine={t.countdownVenue.venueAddress}
          mapEmbedUrl={venue.mapEmbedUrl}
        />

        <GoogleMapsButton
          url={venue.googleMapsUrl}
          venueName={t.countdownVenue.venueName}
        />

        <TravelDirections
          airportNote={t.travel.airportNote}
          railwayNote={t.travel.railwayNote}
        />

        <AccommodationInfo
          label={t.travel.whereToStayLabel}
          stayTitle={t.travel.stayTitle}
          stayNote={t.travel.stayNote}
        />
      </ScrollReveal>
    </SectionContainer>
  )
}
