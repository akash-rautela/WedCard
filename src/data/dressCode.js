import dressCodeGuestsImg from '../assets/images/dress-code-guests.webp'

/**
 * Dress code recommendations and color swatches per celebration.
 */
export const DRESS_CODE_DATA = {
  heading: 'Dress code',
  intro: "A colour for each function, if you'd like a hint.",
  heroImage: dressCodeGuestsImg,
  events: [
    {
      id: 'mehendi-attire',
      eventName: 'Mehendi',
      guidance: 'Breezy festive silhouettes in garden greens, ivory, or soft champagne.',
      swatches: [
        { name: 'Sage Leaf', hex: '#7c9a65' },
        { name: 'Ivory Silk', hex: '#eae2d3' },
        { name: 'Antique Gold', hex: '#d4af6a' },
      ],
    },
    {
      id: 'sangeet-attire',
      eventName: 'Sangeet',
      guidance: 'Jewel tones and midnight shimmer made for an evening of dance.',
      swatches: [
        { name: 'Midnight Navy', hex: '#18213d' },
        { name: 'Plum Wine', hex: '#542a46' },
        { name: 'Silver Mist', hex: '#a9b0bc' },
      ],
    },
    {
      id: 'wedding-attire',
      eventName: 'Wedding',
      guidance: 'Traditional Indian formal wear in royal crimson, emerald, or classic gold.',
      swatches: [
        { name: 'Royal Crimson', hex: '#8f2626' },
        { name: 'Emerald Velvet', hex: '#1d4939' },
        { name: 'Champagne Gold', hex: '#d7b778' },
      ],
    },
  ],
}
