/**
 * Sacred Devanagari invocation and elder blessings lead line
 * rendered above the couple names on the formal tome card.
 */
export function FamilyNames({ invocation, inviteLead, inviteLine }) {
  return (
    <div className="mt-4 flex flex-col items-center text-center">
      {invocation && (
        <p className="font-devanagari text-xs tracking-wide text-[var(--color-gold)] sm:text-sm">
          {invocation}
        </p>
      )}
      {inviteLead && (
        <p className="mt-1 font-serif-editorial text-sm italic leading-relaxed text-[var(--color-text-primary)] sm:text-base">
          {inviteLead}
        </p>
      )}
      {inviteLine && (
        <p className="font-serif-editorial text-sm italic leading-relaxed text-[var(--color-text-primary)] sm:text-base">
          {inviteLine}
        </p>
      )}
    </div>
  )
}
