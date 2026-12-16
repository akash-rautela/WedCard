import eventMehendiImg from '../assets/images/event-mehendi.webp'
import eventSangeetImg from '../assets/images/event-sangeet.webp'
import eventWeddingImg from '../assets/images/event-wedding.webp'

/**
 * Celebration timeline events in chronological order.
 * Details reflect the supplied Sheesh Mahal reference cards.
 */
export const CELEBRATION_EVENTS = [
  {
    id: 'mehendi',
    dateLabel: 'FRI, 12 FEB',
    timeLabel: '5.00 pm',
    timeAccentVar: 'var(--color-accent-mehendi)',
    title: 'Mehendi',
    hindiTitle: 'मेहंदी',
    venue: 'The garden terrace',
    description: 'An evening of henna, marigold garlands, and courtyard folk music.',
    calendarStart: '20270212T170000',
    calendarEnd: '20270212T210000',
    imageSrc: eventMehendiImg,
    imageAlt: 'Ornate Sheesh Mahal arch framing the Mehendi garden terrace swing and diyas',
  },
  {
    id: 'sangeet',
    dateLabel: 'SAT, 13 FEB',
    timeLabel: '7.30 pm',
    timeAccentVar: 'var(--color-accent-sangeet)',
    title: 'Sangeet',
    hindiTitle: 'संगीत',
    venue: 'The darbar hall',
    description: 'Dholak rhythms, family performances, and dancing beneath the chandeliers.',
    calendarStart: '20270213T193000',
    calendarEnd: '20270213T233000',
    imageSrc: eventSangeetImg,
    imageAlt: 'Ornate Sheesh Mahal arch framing classical instruments on the Sangeet stage',
  },
  {
    id: 'wedding',
    dateLabel: 'SUN, 14 FEB',
    timeLabel: '7.00 pm',
    timeAccentVar: 'var(--color-accent-wedding)',
    title: 'Wedding',
    hindiTitle: 'विवाह',
    venue: 'By the lake, with dinner after the pheras',
    description: 'Sacred vows around the fire followed by a candlelit royal feast.',
    calendarStart: '20270214T190000',
    calendarEnd: '20270214T235900',
    imageSrc: eventWeddingImg,
    imageAlt: 'Ornate Sheesh Mahal arch framing the floral wedding mandap',
  },
]
