export default function CompletionScreen({ title, accentColor, onReset, onBack }) {
  return (
    <div className="mx-auto max-w-2xl px-5 py-14 text-center">
      <div
        className="mx-auto flex h-16 w-16 items-center justify-center rounded-full text-2xl font-extrabold text-white"
        style={{ backgroundColor: accentColor }}
      >
        ✓
      </div>
      <h2 className="mt-6 font-display text-3xl font-extrabold text-charcoal">You Finished What You Started</h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
        14 days of {title}, done. That's not nothing — most people never make it past day 3.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: accentColor }}
        >
          Back to challenges
        </button>
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-paper-dim"
          style={{ borderColor: 'var(--color-line)' }}
        >
          Start again
        </button>
      </div>
    </div>
  )
}
