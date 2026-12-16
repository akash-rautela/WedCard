/**
 * Accessible guest name field with inline validation feedback.
 */
export function GuestNameInput({ label, placeholder, value, onChange, error }) {
  return (
    <div className="text-left">
      <label
        htmlFor="rsvp-guest-name"
        className="tracked-caps block text-[0.65rem] text-[var(--color-gold)]"
      >
        {label}
      </label>
      <input
        id="rsvp-guest-name"
        name="guestName"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="name"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? 'rsvp-name-error' : undefined}
        className="mt-2 w-full rounded-sm border border-[var(--color-gold-border)] bg-[var(--color-bg-midnight)] px-3.5 py-2.5 font-serif-editorial text-base text-[var(--color-text-primary)] placeholder:italic placeholder:text-[var(--color-text-subtle)] focus:border-[var(--color-gold-bright)] focus:outline-none"
      />
      {error && (
        <p
          id="rsvp-name-error"
          role="alert"
          className="mt-1.5 font-serif-editorial text-xs italic text-[#e58e7c]"
        >
          {error}
        </p>
      )}
    </div>
  )
}
