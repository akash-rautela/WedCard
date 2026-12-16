import { useEffect, useState } from 'react'
import { useLanguage } from '../../context/useLanguage'

function computeTimeLeft(isoTarget) {
  const targetMs = Date.parse(isoTarget)
  if (Number.isNaN(targetMs)) {
    return { isValid: false, isPast: false, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  const diff = targetMs - Date.now()
  if (diff <= 0) {
    return { isValid: true, isPast: true, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  const totalSeconds = Math.floor(diff / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return { isValid: true, isPast: false, days, hours, minutes, seconds }
}

function padTwo(num) {
  return String(num).padStart(2, '0')
}

/**
 * Native JavaScript countdown anchored to an explicit ISO-8601 wedding timezone.
 */
export function WeddingCountdown({ isoTarget }) {
  const { t } = useLanguage()
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(isoTarget))

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(isoTarget))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [isoTarget])

  if (!timeLeft.isValid) {
    return null
  }

  if (timeLeft.isPast) {
    return (
      <div
        role="status"
        className="mx-auto mt-6 max-w-[380px] rounded-sm border border-[var(--color-gold-border)] bg-[var(--color-panel)] px-6 py-5 shadow-[var(--shadow-gold-glow)]"
      >
        <p className="font-script text-2xl text-[var(--color-gold-bright)]">
          {t.countdownVenue.pastHeading}
        </p>
        <p className="mt-1 font-serif-editorial text-sm italic text-[var(--color-text-muted)]">
          {t.countdownVenue.pastCopy}
        </p>
      </div>
    )
  }

  const units = [
    { label: t.countdownVenue.units.days, value: String(timeLeft.days) },
    { label: t.countdownVenue.units.hours, value: padTwo(timeLeft.hours) },
    { label: t.countdownVenue.units.minutes, value: padTwo(timeLeft.minutes) },
    { label: t.countdownVenue.units.seconds, value: padTwo(timeLeft.seconds) },
  ]

  return (
    <div className="mt-6 flex flex-col items-center">
      <div
        aria-label={t.countdownVenue.heading}
        className="mx-auto grid w-full max-w-[390px] grid-cols-4 gap-2.5 sm:gap-3"
      >
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center justify-center rounded-sm border border-[var(--color-gold-border)] bg-[radial-gradient(circle_at_top,rgba(212,175,106,0.12)_0%,var(--color-panel)_75%)] py-3.5 shadow-[var(--shadow-gold-glow)]"
          >
            <span className="font-serif-editorial text-2xl font-semibold tabular-nums leading-none text-[var(--color-gold-bright)] sm:text-[1.85rem]">
              {unit.value}
            </span>
            <span className="tracked-caps mt-1.5 text-[0.58rem] text-[var(--color-text-muted)]">
              {unit.label}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-3 font-serif-editorial text-xs italic text-[var(--color-text-subtle)]">
        {t.countdownVenue.timezoneNote}
      </p>
    </div>
  )
}
