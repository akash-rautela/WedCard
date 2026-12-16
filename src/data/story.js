import gallery1Img from '../assets/images/gallery-1.webp'
import gallery2Img from '../assets/images/gallery-2.webp'
import gallery3Img from '../assets/images/gallery-3.webp'

/**
 * Story milestones and arch-framed couple photo gallery.
 */
export const STORY_DATA = {
  heading: 'Our Story',
  milestones: [
    {
      id: 'chapter-1',
      label: 'First Hello',
      text: 'A chance conversation over filter coffee that lingered long after the evening ended.',
    },
    {
      id: 'chapter-2',
      label: 'The Proposal',
      text: 'Beside quiet waters at twilight, a promise to walk every season together.',
    },
  ],
  galleryHeading: 'Us, so far',
  photos: [
    {
      id: 'photo-1',
      caption: 'Our first portrait together',
      src: gallery1Img,
      alt: 'Tanya and Vikram in traditional ivory and gold wedding attire beneath an ornate sandstone palace arch',
    },
    {
      id: 'photo-2',
      caption: 'Evening stroll along Lake Pichola',
      src: gallery2Img,
      alt: 'Tanya and Vikram walking hand in hand along a candlelit palace courtyard overlooking the lake',
    },
    {
      id: 'photo-3',
      caption: 'Celebrations under the palace chandeliers',
      src: gallery3Img,
      alt: 'Tanya and Vikram smiling beneath glowing palace chandeliers and marigold garlands',
    },
  ],
}
