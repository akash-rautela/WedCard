import familyPortraitImg from '../assets/images/family-portrait.webp'
import ganeshaBlessingImg from '../assets/images/ganesha-blessing.webp'
import royalWeddingTheme from '../assets/audio/royal-wedding-theme.wav'
import venueHaveliImg from '../assets/images/venue-haveli.webp'

/**
 * Central wedding configuration.
 * Couple, parent, venue, and schedule values align with the supplied reference cards;
 * update phone/Spotify/final client edits before publishing.
 */
export const INVITATION_DATA = {
  couple: {
    partnerOne: 'Tanya',
    partnerTwo: 'Vikram',
    partnerOneFull: 'Tanya Sharma',
    partnerTwoFull: 'Vikram Mehra',
    initials: 'T & V',
    sealMonogram: 'TV',
    sealTopText: 'TANYA & VIKRAM',
    sealBottomText: 'तान्या · विक्रम',
    city: 'Udaipur',
  },
  date: {
    day: '14',
    month: 'February',
    year: '2027',
    fullDisplay: 'Sunday, 14 February 2027',
    isoTarget: '2027-02-14T19:00:00+05:30',
    timezoneLabel: 'IST (India Standard Time)',
  },
  opening: {
    prompt: 'Tap to light the lamp',
    welcomeLead: 'Welcome to the wedding of',
  },
  formalCard: {
    ganeshaImage: ganeshaBlessingImg,
    ganeshaBlessing: 'Seeking the divine blessings of Lord Ganesha',
    invocation: '॥ श्री गणेशाय नमः ॥',
    inviteLead: 'With the blessings of our elders,',
    inviteLine: 'you are invited to the wedding of',
    brideRelation: 'DAUGHTER OF',
    parentsBrideLineOne: 'SMT. ANJALI &',
    parentsBrideLineTwo: 'SHRI RAJEEV SHARMA',
    connectorWord: 'with',
    groomRelation: 'SON OF',
    parentsGroomLineOne: 'SMT. KAVITA &',
    parentsGroomLineTwo: 'SHRI SUNIL MEHRA',
    venueLine: 'The Haveli, Lake Pichola, Udaipur',
  },
  venue: {
    name: 'The Haveli, Lake Pichola',
    addressLine: 'Gangaur Ghat Road, Udaipur, Rajasthan',
    heroImage: venueHaveliImg,
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Gangaur+Ghat+Road+Lake+Pichola+Udaipur+Rajasthan&t=&z=15&ie=UTF8&output=embed',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Gangaur+Ghat+Road+Lake+Pichola+Udaipur+Rajasthan',
  },
  travel: {
    airportNote:
      "Udaipur airport (UDR) is 40 minutes away. We'll meet every flight on the 12th.",
    railwayNote: 'Udaipur City railway station is 20 minutes away.',
    stayTitle: 'The Haveli, family wing',
    stayNote: 'Rooms are held for family from the 12th to the 15th.',
  },
  families: {
    intro:
      'With blessings from the Sharma and Mehra families, we look forward to welcoming you to Udaipur for three evenings of warmth, music, and togetherness.',
    closingQuote: 'We cannot wait to celebrate with you.',
    portraitSrc: familyPortraitImg,
  },
  music: {
    title: 'Raga Yaman — Royal Sheesh Mahal',
    artist: 'Traditional Instrumental',
    audioSrc: royalWeddingTheme,
    spotifyUrl: 'https://open.spotify.com/',
  },
  rsvp: {
    heading: 'Will you join us?',
    subcopy: 'Kindly let us know which celebrations you will attend.',
    whatsappPhone: '', // TODO: Add final host WhatsApp number (digits with country code, e.g. 9198XXXXXXXX)
    maxGuestsPerEvent: 6,
  },
}
