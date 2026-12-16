import { AnimatePresence, motion } from 'framer-motion'

/**
 * Unlit-state instruction prompt that smoothly disappears once the diya is lit.
 */
export function OpeningPrompt({ isLit, text }) {
  return (
    <AnimatePresence>
      {!isLit && (
        <motion.p
          key="opening-prompt"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="tracked-caps mt-3 text-[var(--color-gold-bright)] drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]"
        >
          {text}
        </motion.p>
      )}
    </AnimatePresence>
  )
}
