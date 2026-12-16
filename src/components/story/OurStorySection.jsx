import { useLanguage } from '../../context/useLanguage'
import { STORY_DATA } from '../../data/story'
import {
  OrnamentDivider,
  ScrollReveal,
  SectionContainer,
  SectionHeading,
} from '../common'
import { CouplePhotoGallery } from './CouplePhotoGallery'
import { StoryMilestone } from './StoryMilestone'

/**
 * Section D — Our Story + Arch Photo Gallery
 */
export function OurStorySection() {
  const { t } = useLanguage()

  const translatedPhotos = STORY_DATA.photos.map((photo, idx) => ({
    ...photo,
    caption: t.story.captions[idx] || photo.caption,
  }))

  return (
    <SectionContainer id="our-story" ariaLabelledBy="story-heading">
      <ScrollReveal>
        <SectionHeading id="story-heading" title={t.story.heading} />
        <OrnamentDivider />
      </ScrollReveal>

      <div className="mt-6 space-y-6">
        {t.story.milestones.map((item, idx) => (
          <StoryMilestone
            key={item.id}
            label={item.label}
            text={item.text}
            delay={idx * 0.1}
          />
        ))}
      </div>

      <ScrollReveal delay={0.15}>
        <CouplePhotoGallery
          heading={t.story.galleryHeading}
          swipeHint={t.story.swipeHint}
          photos={translatedPhotos}
        />
      </ScrollReveal>
    </SectionContainer>
  )
}
