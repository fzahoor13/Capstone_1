export default function ProductPicker({ products, progressByProduct, onSelect }) {
  return (
    <div className="mx-auto max-w-2xl px-5 py-12 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">14-day challenge trackers</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-charcoal sm:text-4xl">Pick your challenge</h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
        Same 14-day structure, three specific problems. Each one is built for a different life, not a reskin of the others.
      </p>

      <div className="mt-8 flex flex-col gap-4">
        {products.map((product) => {
          const total = product.days.length
          const completed = progressByProduct[product.id]?.completedDays?.length ?? 0
          return (
            <button
              key={product.id}
              type="button"
              onClick={() => onSelect(product.id)}
              className="group flex items-center gap-4 rounded-2xl border bg-white p-5 text-left transition-transform hover:-translate-y-0.5"
              style={{ borderColor: 'var(--color-line)' }}
            >
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-lg font-extrabold text-white"
                style={{ backgroundColor: product.accentColor }}
              >
                {product.id.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-lg font-bold text-charcoal">{product.title}</h2>
                <p className="text-sm text-muted">{product.tagline}</p>
                {completed > 0 && (
                  <p className="mt-1 text-xs font-semibold" style={{ color: product.accentColor }}>
                    {completed}/{total} days complete
                  </p>
                )}
              </div>
              <span className="shrink-0 text-muted transition-transform group-hover:translate-x-1" aria-hidden="true">
                →
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
