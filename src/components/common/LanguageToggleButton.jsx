import { useLanguage } from '../../context/useLanguage'

/**
 * Floating pill toggle (`हिं` / `EN`) matching the reference screen,
 * anchored cleanly above the floating audio button.
 */
export function LanguageToggleButton() {
  const { isHindi, t, toggleLanguage } = useLanguage()

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={t.controls.switchAria}
      aria-pressed={isHindi}
      title={t.controls.switchAria}
      className="fixed right-4 bottom-20 z-50 flex h-9 min-w-12 cursor-pointer items-center justify-center rounded-full border border-[var(--color-gold-border)] bg-[rgba(16,16,22,0.88)] px-3 text-xs font-medium tracking-wide text-[var(--color-gold-bright)] shadow-[0_6px_18px_rgba(0,0,0,0.65)] backdrop-blur-sm transition-all hover:border-[var(--color-gold)] hover:bg-[#1a1822] active:scale-95"
    >
      <span className={isHindi ? 'font-serif-editorial' : 'font-devanagari'}>
        {t.controls.switchLabel}
      </span>
    </button>
  )
}
