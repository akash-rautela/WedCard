import { useLanguage } from '../../context/useLanguage'
import { INVITATION_DATA } from '../../data/invitation'
import { OrnamentDivider } from '../common'
import { ClosingMessage } from './ClosingMessage'
import { FooterMonogram } from './FooterMonogram'

/**
 * Closing Section / Footer
 */
export function Footer() {
  const { t } = useLanguage()
  const { couple } = INVITATION_DATA

  return (
    <footer className="border-t border-[var(--color-gold-subtle)] px-5 py-14 text-center">
      <div className="mx-auto flex max-w-[var(--max-width-content)] flex-col items-center">
        <FooterMonogram initials={couple.initials} />
        <ClosingMessage quote={t.families.closingQuote} />
        <OrnamentDivider size="sm" className="my-4" />
        <p className="font-script text-3xl text-[var(--color-gold-bright)]">
          {t.footer.coupleLine}
        </p>
        <p className="tracked-caps mt-2 text-[var(--color-text-muted)]">
          {t.footer.city}
        </p>
      </div>
    </footer>
  )
}
