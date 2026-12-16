/**
 * Ceremonial couple names in gold calligraphic script,
 * matching the formal tome card hierarchy ("Tanya Sharma / with / Vikram Mehra").
 */
export function CoupleNames({
  partnerOneFull,
  partnerTwoFull,
  brideRelation,
  parentsBrideLineOne,
  parentsBrideLineTwo,
  connectorWord,
  groomRelation,
  parentsGroomLineOne,
  parentsGroomLineTwo,
  headingId,
}) {
  return (
    <div className="mt-4 flex w-full flex-col items-center text-center">
      <h2
        id={headingId}
        className="font-script max-w-full break-words text-[clamp(2.05rem,7.2vw,2.5rem)] leading-[1.12] text-gold-gradient"
      >
        {partnerOneFull}
      </h2>

      <div className="mt-2 space-y-0.5 text-center">
        <p className="tracked-caps text-[0.7rem] tracking-[0.24em] text-[var(--color-text-muted)]">
          {brideRelation}
        </p>
        <p className="font-serif-editorial text-sm font-medium tracking-[0.12em] uppercase text-[var(--color-text-primary)] sm:text-[0.92rem]">
          {parentsBrideLineOne}
        </p>
        <p className="font-serif-editorial text-sm font-medium tracking-[0.12em] uppercase text-[var(--color-text-primary)] sm:text-[0.92rem]">
          {parentsBrideLineTwo}
        </p>
      </div>

      <p className="font-script my-2.5 text-2xl leading-none text-[var(--color-gold)]">
        {connectorWord}
      </p>

      <p className="font-script max-w-full break-words text-[clamp(2.05rem,7.2vw,2.5rem)] leading-[1.12] text-gold-gradient">
        {partnerTwoFull}
      </p>

      <div className="mt-2 space-y-0.5 text-center">
        <p className="tracked-caps text-[0.7rem] tracking-[0.24em] text-[var(--color-text-muted)]">
          {groomRelation}
        </p>
        <p className="font-serif-editorial text-sm font-medium tracking-[0.12em] uppercase text-[var(--color-text-primary)] sm:text-[0.92rem]">
          {parentsGroomLineOne}
        </p>
        <p className="font-serif-editorial text-sm font-medium tracking-[0.12em] uppercase text-[var(--color-text-primary)] sm:text-[0.92rem]">
          {parentsGroomLineTwo}
        </p>
      </div>
    </div>
  )
}
