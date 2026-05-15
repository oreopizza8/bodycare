import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import ModeToggle from './ModeToggle'
import ExerciseCard from './ExerciseCard'
import AnimationPlayer from './AnimationPlayer'

/**
 * 하단 시트(Bottom Sheet) — Framer Motion 슬라이드 패널.
 * 두 가지 화면: (1) 선택 부위의 운동 목록  (2) 운동 상세 + 애니메이션 플레이어.
 * App 에서 key={part} 로 마운트되므로 부위가 바뀌면 내부 상태가 초기화된다.
 */
export default function ExerciseSheet({
  part,
  partLabel,
  exercises,
  mode,
  onModeChange,
  onClose,
}) {
  const [selected, setSelected] = useState(null)

  const list = useMemo(
    () => exercises.filter((e) => e.bodyPart === part && e.category === mode),
    [exercises, part, mode],
  )

  return (
    <>
      <motion.div
        className="fixed inset-0 z-40 bg-black/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[86vh] max-w-md flex-col
                   rounded-t-3xl bg-bg safe-bottom"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 34 }}
      >
        {/* 그래버 + 헤더 */}
        <div className="shrink-0 px-5 pt-2.5">
          <div className="mx-auto h-1.5 w-10 rounded-full bg-line" />
          <div className="mt-3 flex items-center justify-between">
            {selected ? (
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="-ml-1 text-sm font-bold text-accent"
              >
                ‹ 목록
              </button>
            ) : (
              <h2 className="text-lg font-extrabold text-ink">
                {partLabel} 운동 <span className="text-muted">{list.length}</span>
              </h2>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="닫기"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-line text-sub"
            >
              ✕
            </button>
          </div>
        </div>

        {/* 내용 */}
        <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-7 pt-3">
          {selected ? (
            <ExerciseDetail exercise={selected} />
          ) : (
            <>
              <ModeToggle mode={mode} onChange={onModeChange} />
              <div className="mt-4 flex flex-col gap-2.5">
                {list.length === 0 ? (
                  <p className="py-12 text-center text-sm text-muted">
                    이 모드에 등록된 운동이 아직 없어요.
                  </p>
                ) : (
                  list.map((ex) => (
                    <ExerciseCard
                      key={ex.id}
                      exercise={ex}
                      onClick={() => setSelected(ex)}
                    />
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </motion.div>
    </>
  )
}

function ExerciseDetail({ exercise }) {
  return (
    <div>
      <AnimationPlayer
        animationKey={exercise.animationKey}
        defaultSpeed={exercise.playbackSpeed}
        referenceImageUrl={exercise.referenceImageUrl}
      />

      <div className="mt-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-bold text-accent">
            {exercise.exerciseLevelLabel}
          </span>
          <span className="rounded-full bg-line px-2 py-0.5 text-[11px] font-bold text-sub">
            {exercise.categoryLabel}
          </span>
        </div>
        <h3 className="mt-2 text-xl font-extrabold text-ink">{exercise.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-sub">{exercise.description}</p>

        {/* BOSS 코칭 포인트 */}
        <div className="mt-3 rounded-2xl bg-accent-soft p-3.5">
          <div className="text-[11px] font-extrabold text-accent">💡 코칭 포인트</div>
          <p className="mt-1 text-sm font-medium leading-relaxed text-ink">
            {exercise.coachingTip}
          </p>
        </div>

        <div className="mt-3">
          <InfoBox label="필요 도구" value={exercise.equipment} />
        </div>
      </div>
    </div>
  )
}

function InfoBox({ label, value }) {
  return (
    <div className="rounded-2xl bg-surface p-3 shadow-sm">
      <div className="text-[11px] font-bold text-muted">{label}</div>
      <div className="mt-0.5 text-sm font-bold text-ink">{value}</div>
    </div>
  )
}
