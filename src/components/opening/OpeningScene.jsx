import { useCallback } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { Diya } from './Diya'
import { LightBloom } from './LightBloom'
import { OpeningPrompt } from './OpeningPrompt'
import { OpeningWelcome } from './OpeningWelcome'
import { PalaceBackdrop } from './PalaceBackdrop'

/**
 * Opening Scene (Sheesh Mahal Palace + Interactive Diya)
 */
export function OpeningScene({ isLit, onLight }) {
  const prefersReduced = useReducedMotion()
  const { t } = useLanguage()

  const handleScrollNext = useCallback(() => {
    if (!isLit) return
    const nextSection = document.getElementById('date-reveal')
    if (nextSection) {
      nextSection.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
      })
    }
  }, [isLit, prefersReduced])

  return (
    <section
      id="opening"
      aria-labelledby="opening-title"
      onClick={!isLit ? onLight : undefined}
      className={`relative flex h-dvh min-h-[520px] w-full items-center justify-center overflow-hidden bg-[#05060b] ${
        !isLit ? 'cursor-pointer' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 85% at 50% 50%, rgba(28, 22, 18, 0.25) 0%, #05060b 78%)',
        }}
      />

      <div className="relative h-full w-full overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.9)] sm:max-w-[480px]">
        <PalaceBackdrop isLit={isLit} />
        <LightBloom isLit={isLit} />

        {/* Central Arch Sanctuary: Delayed Couple Welcome centered vertically in the arch */}
        <div className="absolute inset-x-10 top-[46%] z-20 flex -translate-y-1/2 flex-col items-center justify-center sm:inset-x-14">
          <OpeningWelcome isLit={isLit} opening={t.opening} couple={t.couple} />
        </div>

        <div className="absolute inset-x-0 bottom-[13.8%] z-30 flex flex-col items-center">
          <Diya isLit={isLit} onLight={onLight} />
        </div>

        <div className="absolute inset-x-0 bottom-[3.2%] z-30 flex flex-col items-center px-4 text-center">
          <OpeningPrompt isLit={isLit} text={t.opening.prompt} />

          {isLit && (
            <motion.button
              type="button"
              onClick={handleScrollNext}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReduced ? 0.15 : 0.65,
                delay: prefersReduced ? 0.1 : 1.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              aria-label={t.opening.scrollDown}
              className="group flex cursor-pointer flex-col items-center gap-0.5 rounded-sm px-4 py-1 text-[var(--color-text-primary)] transition-opacity hover:opacity-90"
            >
              <span className="font-script text-2xl leading-none text-[var(--color-text-primary)] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                {t.opening.scrollDown}
              </span>
              <ChevronDown
                className={`h-4 w-4 text-[var(--color-gold-bright)] ${
                  prefersReduced ? '' : 'animate-subtle-float'
                }`}
                aria-hidden="true"
              />
            </motion.button>
          )}
        </div>
      </div>
    </section>
  )
}
