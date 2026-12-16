import { useLanguage } from '../../context/useLanguage'
import { DRESS_CODE_DATA } from '../../data/dressCode'
import {
  OrnamentDivider,
  ScrollReveal,
  SectionContainer,
  SectionHeading,
} from '../common'
import { DressCodeEvent } from './DressCodeEvent'
import { DressCodeHeroImage } from './DressCodeHeroImage'

/**
 * Section H — Dress Code
 */
export function DressCodeSection() {
  const { t } = useLanguage()

  return (
    <SectionContainer id="dress-code" ariaLabelledBy="dresscode-heading">
      <ScrollReveal>
        <SectionHeading
          id="dresscode-heading"
          title={t.dressCode.heading}
          subtitle={t.dressCode.intro}
        />
        <OrnamentDivider />

        <DressCodeHeroImage
          src={DRESS_CODE_DATA.heroImage}
          alt={t.dressCode.heading}
        />

        <div className="mt-7 space-y-4">
          {DRESS_CODE_DATA.events.map((item, idx) => {
            const localized = t.dressCode.events[idx]
            const mergedItem = {
              ...item,
              eventName: localized?.eventName || item.eventName,
              guidance: localized?.guidance || item.guidance,
              swatches: item.swatches.map((sw, sIdx) => ({
                ...sw,
                name: localized?.swatchNames?.[sIdx] || sw.name,
              })),
            }
            return <DressCodeEvent key={item.id} item={mergedItem} />
          })}
        </div>
      </ScrollReveal>
    </SectionContainer>
  )
}
