/**
 * Introductory family blessings and parent names without inventing extra details.
 */
export function FamilyIntroduction({ intro, parentsBride, parentsGroom }) {
  return (
    <div className="mx-auto mt-2 max-w-[36ch] space-y-4 text-center">
      <p className="font-serif-editorial text-[1.06rem] leading-relaxed text-[var(--color-text-muted)]">
        {intro}
      </p>
      <div className="space-y-1 text-sm text-[var(--color-gold)]">
        {parentsBride && <p>{parentsBride}</p>}
        {parentsGroom && <p>{parentsGroom}</p>}
      </div>
    </div>
  )
}
