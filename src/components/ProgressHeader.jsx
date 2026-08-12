export default function ProgressHeader({ title, tagline, accentColor, completedCount, total, onReset, onBack }) {
  const pct = total ? Math.round((completedCount / total) * 100) : 0

  return (
    <div className="sticky top-0 z-10 border-b bg-paper/95 pb-5 pt-6 backdrop-blur" style={{ borderColor: 'var(--color-line)' }}>
      <div className="mx-auto max-w-2xl px-5">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold uppercase tracking-wide text-muted transition-colors hover:text-charcoal"
          >
            ← All challenges
          </button>
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-semibold uppercase tracking-wide text-muted transition-colors hover:text-charcoal"
          >
            Reset progress
          </button>
        </div>

        <h1 className="mt-3 font-display text-2xl font-extrabold text-charcoal sm:text-3xl">{title}</h1>
        <p className="mt-1 text-sm text-muted">{tagline}</p>

        <div className="mt-4 flex items-center gap-3">
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-paper-dim">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${pct}%`, backgroundColor: accentColor }}
            />
          </div>
          <span className="whitespace-nowrap text-sm font-semibold text-charcoal">
            {completedCount}/{total} days
          </span>
        </div>
      </div>
    </div>
  )
}
