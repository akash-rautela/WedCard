import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../../context/useLanguage'
import { OrnamentDivider } from '../common'

/**
 * Delayed ceremonial welcome text centered inside the dark Sheesh Mahal arch
 * after the diya illuminates the doorway.
 */
export function OpeningWelcome({ isLit, opening, couple }) {
  const prefersReduced = useReducedMotion()
  const { isHindi } = useLanguage()

  const baseDelay = prefersReduced ? 0.05 : 0.55
  const heroSizeClass = isHindi
    ? 'text-[clamp(1.9rem,6.8vw,2.45rem)] leading-[1.15]'
    : 'text-[clamp(2.45rem,8.5vw,3.1rem)] leading-[1.06]'

  return (
    <div
      className="relative z-20 flex w-full flex-col items-center px-1 text-center"
      aria-live="polite"
    >
      <motion.p
        initial={false}
        animate={isLit ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{
          duration: prefersReduced ? 0.15 : 0.7,
          delay: isLit ? baseDelay : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="font-serif-editorial text-[0.9rem] font-medium tracking-[0.03em] text-[var(--color-text-primary)] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-[1rem]"
      >
        {opening.welcomeLead}
      </motion.p>

      <motion.h1
        id="opening-title"
        initial={false}
        animate={isLit ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
        transition={{
          duration: prefersReduced ? 0.15 : 0.85,
          delay: isLit ? baseDelay + 0.18 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`font-script mt-2 flex flex-col items-center text-gold-gradient drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] ${heroSizeClass}`}
      >
        <span>{couple.partnerOne}</span>
        <span className="my-0.5 text-[1.4rem] leading-none text-[var(--color-gold)]">
          {couple.connectorAnd || '&'}
        </span>
        <span>{couple.partnerTwo}</span>
      </motion.h1>

      <motion.div
        initial={false}
        animate={isLit ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
        transition={{
          duration: prefersReduced ? 0.15 : 0.7,
          delay: isLit ? baseDelay + 0.36 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <OrnamentDivider size="sm" className="my-2.5 max-w-[130px]" />
      </motion.div>

      <motion.p
        initial={false}
        animate={isLit ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
        transition={{
          duration: prefersReduced ? 0.15 : 0.65,
          delay: isLit ? baseDelay + 0.5 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="tracked-caps text-[0.74rem] font-semibold tracking-[0.32em] text-[var(--color-text-primary)] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]"
      >
        {couple.city}
      </motion.p>
    </div>
  )
}
