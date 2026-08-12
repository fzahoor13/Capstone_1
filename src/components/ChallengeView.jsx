import ProgressHeader from './ProgressHeader'
import DayCard from './DayCard'
import CompletionScreen from './CompletionScreen'

export default function ChallengeView({ product, progress, onToggleDay, onExtraChange, onReset, onBack }) {
  const completedDays = progress?.completedDays ?? []
  const extraByDay = progress?.extraByDay ?? {}
  const total = product.days.length
  const isComplete = completedDays.length >= total

  return (
    <div>
      <ProgressHeader
        title={product.title}
        tagline={product.tagline}
        accentColor={product.accentColor}
        completedCount={completedDays.length}
        total={total}
        onReset={onReset}
        onBack={onBack}
      />

      {isComplete && (
        <CompletionScreen title={product.title} accentColor={product.accentColor} onReset={onReset} onBack={onBack} />
      )}

      <div className="mx-auto max-w-2xl px-5 py-8">
        <div className="flex flex-col gap-4">
          {product.days.map((day) => (
            <DayCard
              key={day.day}
              day={day}
              accentColor={product.accentColor}
              completed={completedDays.includes(day.day)}
              onToggle={() => onToggleDay(day.day)}
              extraMechanic={product.extraMechanic}
              extraValue={extraByDay[day.day]}
              onExtraChange={(value) => onExtraChange(day.day, value)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
