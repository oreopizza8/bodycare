import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import BodyMap from './components/BodyMap'
import ExerciseSheet from './components/ExerciseSheet'
import { loadExercises } from './lib/api'

const LABELS = {
  SHOULDER: '어깨',
  CORE: '코어',
  CHEST: '가슴',
  ARM: '팔',
  LEG: '다리',
  BACK: '등',
  GLUTE: '둔근',
}

export default function App() {
  const [exercises, setExercises] = useState([])
  const [source, setSource] = useState(null)
  const [loading, setLoading] = useState(true)
  const [part, setPart] = useState(null)
  const [mode, setMode] = useState('BODYWEIGHT_BAND')
  const [toast, setToast] = useState(null)

  useEffect(() => {
    loadExercises().then((res) => {
      setExercises(res.exercises)
      setSource(res.source)
      setLoading(false)
    })
  }, [])

  const showToast = (msg) => {
    setToast(msg)
    window.clearTimeout(showToast._t)
    showToast._t = window.setTimeout(() => setToast(null), 2000)
  }

  return (
    <div className="mx-auto flex h-full max-w-md flex-col">
      {/* 헤더 */}
      <header className="safe-top px-5 pb-2 pt-4">
        <h1 className="text-[22px] font-extrabold tracking-tight text-ink">
          My Body Click
        </h1>
        <p className="mt-0.5 text-[13px] text-sub">
          궁금한 부위를 터치하면 운동을 알려드려요
        </p>
      </header>

      {/* 보디 맵 */}
      <main className="relative flex-1 overflow-hidden px-4">
        <div className="flex h-full items-center justify-center">
          {loading ? (
            <p className="text-sm text-muted">불러오는 중…</p>
          ) : (
            <BodyMap
              selected={part}
              onSelect={setPart}
              onInactive={(label) =>
                showToast(`${label}은(는) 아직 준비 중이에요.`)
              }
            />
          )}
        </div>

        {!loading && !part && (
          <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
            <span className="rounded-full bg-surface px-3 py-1.5 text-xs font-medium text-sub shadow-sm">
              👆 부위를 눌러보세요 (앞/뒤 시점 토글 가능)
            </span>
          </div>
        )}
      </main>

      {/* 데이터 소스 표시 */}
      {source && (
        <div className="px-5 pb-1.5">
          <span className="text-[11px] text-muted">
            {source === 'backend'
              ? '● 서버에 연결됨'
              : '● 오프라인 모드 (내장 데이터 사용 중)'}
          </span>
        </div>
      )}

      {/* 토스트 */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 16, x: '-50%' }}
            className="fixed bottom-24 left-1/2 z-50 rounded-full bg-ink px-4 py-2
                       text-xs font-medium text-white shadow-lg"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 하단 시트 */}
      <AnimatePresence>
        {part && (
          <ExerciseSheet
            key={part}
            part={part}
            partLabel={LABELS[part] || part}
            exercises={exercises}
            mode={mode}
            onModeChange={setMode}
            onClose={() => setPart(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
