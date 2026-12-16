import { useLanguage } from '../../context/useLanguage'
import { GoldButton } from '../common'

/**
 * Prominent pill-shaped Google Maps navigation button matching the reference.
 */
export function GoogleMapsButton({ url, venueName }) {
  const { t } = useLanguage()

  return (
    <div className="mt-5 flex justify-center">
      <GoldButton
        href={url}
        target="_blank"
        variant="solid"
        ariaLabel={`${t.travel.openMapsButton}: ${venueName}`}
        className="rounded-full bg-gradient-to-b from-[#9d8350] via-[#7e673b] to-[#634f2c] px-8 py-3 text-xs font-medium tracking-[0.22em] text-[#f4ede0] shadow-[0_6px_20px_rgba(0,0,0,0.45)]"
      >
        {t.travel.openMapsButton}
      </GoldButton>
    </div>
  )
}
