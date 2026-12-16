import { MessageCircle } from 'lucide-react'
import { GoldButton } from '../common'

/**
 * Primary RSVP submission button triggering WhatsApp message handoff.
 */
export function WhatsAppSubmitButton({ label = 'Send on WhatsApp' }) {
  return (
    <GoldButton
      type="submit"
      variant="solid"
      className="mt-6 w-full py-3"
      ariaLabel={label}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
    </GoldButton>
  )
}
