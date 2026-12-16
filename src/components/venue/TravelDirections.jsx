/**
 * Travel guidance matching reference copy for airport and railway arrivals.
 */
export function TravelDirections({ airportNote, railwayNote }) {
  return (
    <div className="mx-auto mt-8 max-w-[34ch] space-y-4 text-center font-serif-editorial text-[1.06rem] leading-relaxed text-[var(--color-text-muted)]">
      {airportNote && <p>{airportNote}</p>}
      {railwayNote && <p>{railwayNote}</p>}
    </div>
  )
}
