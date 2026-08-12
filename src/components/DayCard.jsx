import ExtraTracker from './ExtraTracker'

export default function DayCard({ day, accentColor, completed, onToggle, extraMechanic, extraValue, onExtraChange }) {
  return (
    <div
      className="rounded-2xl border p-5 transition-colors sm:p-6"
      style={
        completed
          ? { backgroundColor: `${accentColor}14`, borderColor: `${accentColor}55` }
          : { backgroundColor: '#ffffff', borderColor: 'var(--color-line)' }
      }
    >
      <div className="flex items-start gap-4">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold text-white"
          style={{ backgroundColor: accentColor }}
        >
          {day.day}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted">{day.tag}</span>
            <button
              type="button"
              onClick={onToggle}
              aria-pressed={completed}
              aria-label={completed ? `Mark day ${day.day} incomplete` : `Mark day ${day.day} complete`}
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors"
              style={
                completed
                  ? { backgroundColor: accentColor, borderColor: accentColor }
                  : { borderColor: 'var(--color-line)' }
              }
            >
              {completed && (
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-white" aria-hidden="true">
                  <path d="M6.5 11.5 3 8l1.4-1.4L6.5 8.7l5.1-5.1L13 5z" />
                </svg>
              )}
            </button>
          </div>

          <p className="mt-2 text-[15px] leading-relaxed text-charcoal">{day.text}</p>

          {extraMechanic && day.hasExtraTracker && (
            <div className="mt-4 border-t pt-4" style={{ borderColor: 'var(--color-line)' }}>
              <ExtraTracker mechanic={extraMechanic} value={extraValue} onChange={onExtraChange} accentColor={accentColor} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
