import { useCallback, useState } from 'react'
import { useLanguage } from '../../context/useLanguage'
import { GoldButton } from '../common'
import { ScratchInstruction } from './ScratchInstruction'
import { ScratchTile } from './ScratchTile'

/**
 * Three-tile scratch card revealing Day, Month, and Year independently,
 * paired with an accessible "Reveal date" fallback button.
 */
export function ScratchDateCard() {
  const { t } = useLanguage()
  const [revealedIds, setRevealedIds] = useState({
    day: false,
    month: false,
    year: false,
  })
  const [forceRevealed, setForceRevealed] = useState(false)

  const allRevealed =
    forceRevealed || (revealedIds.day && revealedIds.month && revealedIds.year)

  const handleTileReveal = useCallback((key) => {
    setRevealedIds((prev) => (prev[key] ? prev : { ...prev, [key]: true }))
  }, [])

  const handleRevealAll = useCallback(() => {
    setForceRevealed(true)
    setRevealedIds({ day: true, month: true, year: true })
  }, [])

  const tiles = [
    { key: 'day', label: t.dateReveal.dayLabel, value: t.dateReveal.dayValue },
    { key: 'month', label: t.dateReveal.monthLabel, value: t.dateReveal.monthValue },
    { key: 'year', label: t.dateReveal.yearLabel, value: t.dateReveal.yearValue },
  ]

  return (
    <div className="mt-4 flex flex-col items-center">
      <ScratchInstruction allRevealed={allRevealed} />

      <div className="mx-auto mt-6 grid w-full max-w-[360px] grid-cols-3 gap-3">
        {tiles.map((tile) => (
          <ScratchTile
            key={tile.key}
            label={tile.label}
            value={tile.value}
            scratchHint={t.dateReveal.scratchHint}
            forceRevealed={forceRevealed}
            onReveal={() => handleTileReveal(tile.key)}
          />
        ))}
      </div>

      <div className="mt-6">
        {!allRevealed ? (
          <GoldButton
            onClick={handleRevealAll}
            variant="outline"
            ariaLabel={t.dateReveal.revealButton}
            className="px-5 py-2 text-xs"
          >
            {t.dateReveal.revealButton}
          </GoldButton>
        ) : (
          <p className="tracked-caps text-[var(--color-gold)]">
            {t.dateReveal.dayValue} · {t.dateReveal.monthValue} · {t.dateReveal.yearValue}
          </p>
        )}
      </div>
    </div>
  )
}
