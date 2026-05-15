// 운동 목록의 한 줄 카드
export default function ExerciseCard({ exercise, onClick }) {
  const isStretch = exercise.exerciseLevel === 'STRETCHING'
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-2xl bg-surface p-3 text-left
                 shadow-sm active:scale-[0.98] transition-transform"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bg text-xl">
        {isStretch ? '🧘' : '💪'}
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[15px] font-bold text-ink">{exercise.name}</div>
        <div className="mt-0.5 truncate text-xs text-sub">{exercise.equipment}</div>
      </div>
      <span
        className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${
          isStretch ? 'bg-line text-sub' : 'bg-accent-soft text-accent'
        }`}
      >
        {exercise.exerciseLevelLabel}
      </span>
    </button>
  )
}
