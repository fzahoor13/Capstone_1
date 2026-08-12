export default function ExtraTracker({ mechanic, value, onChange, accentColor }) {
  if (!mechanic) return null

  if (mechanic.trackType === 'count') {
    const current = value ?? 0
    const target = mechanic.target ?? 5
    return (
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted">{mechanic.name}</span>
          <span className="whitespace-nowrap text-xs font-semibold" style={{ color: accentColor }}>
            {current}/{target} {mechanic.unit ?? ''}
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-muted">{mechanic.description}</p>
        <div className="mt-2.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onChange(Math.max(0, current - 1))}
            aria-label={`Decrease ${mechanic.name}`}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-sm font-bold text-charcoal transition-colors hover:bg-paper-dim"
          >
            −
          </button>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-paper-dim">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, (current / target) * 100)}%`, backgroundColor: accentColor }}
            />
          </div>
          <button
            type="button"
            onClick={() => onChange(current + 1)}
            aria-label={`Increase ${mechanic.name}`}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-sm font-bold text-charcoal transition-colors hover:bg-paper-dim"
          >
            +
          </button>
        </div>
      </div>
    )
  }

  if (mechanic.trackType === 'scale') {
    const min = mechanic.min ?? 1
    const max = mechanic.max ?? 10
    const current = value ?? min
    return (
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted">{mechanic.name}</span>
          <span className="whitespace-nowrap text-xs font-semibold" style={{ color: accentColor }}>
            {current}/{max}
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-muted">{mechanic.description}</p>
        <input
          type="range"
          min={min}
          max={max}
          value={current}
          onChange={(event) => onChange(Number(event.target.value))}
          className="mt-2.5 w-full cursor-pointer"
          style={{ accentColor }}
        />
      </div>
    )
  }

  return null
}
