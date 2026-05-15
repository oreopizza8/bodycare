import { useEffect, useState } from 'react'
import { ExerciseAnimation } from './animations/registry'

/**
 * 동작 애니메이션 + 재생 컨트롤(재생/일시정지, 0.5x/1.0x).
 * - referenceImageUrl 이 있으면 free-exercise-db 의 시작(0.jpg)/끝(1.jpg) 자세 사진을
 *   부드럽게 교차 페이드해 실제 사람의 운동 동작을 보여준다.
 * - 없으면(스트레칭 2종) 내장 SVG 모션으로 폴백.
 */

const SPEEDS = [0.5, 1]

// 시작/끝 자세 사진을 일정 간격으로 교차 페이드
function PhotoAnimation({ startUrl, endUrl, speed, playing }) {
  const [showEnd, setShowEnd] = useState(false)

  useEffect(() => {
    if (!playing) return
    // 한 프레임 유지 시간: 1x = 1초, 0.5x = 2초 (한 rep 약 2초/4초)
    const interval = 1000 / speed
    const id = setInterval(() => setShowEnd((v) => !v), interval)
    return () => clearInterval(id)
  }, [speed, playing])

  const imgStyle = (visible) => ({
    opacity: visible ? 1 : 0,
    transition: 'opacity 500ms ease-in-out',
  })

  return (
    <div className="relative h-full w-full bg-white">
      <img
        src={startUrl}
        alt="시작 자세"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-contain"
        style={imgStyle(!showEnd)}
      />
      <img
        src={endUrl}
        alt="끝 자세"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-contain"
        style={imgStyle(showEnd)}
      />
    </div>
  )
}

export default function AnimationPlayer({ animationKey, defaultSpeed = 1, referenceImageUrl }) {
  const [speed, setSpeed] = useState(defaultSpeed === 0.5 ? 0.5 : 1)
  const [playing, setPlaying] = useState(true)

  // /0.jpg -> /1.jpg 로 끝 자세 URL 도출 (free-exercise-db 규약)
  const endUrl = referenceImageUrl ? referenceImageUrl.replace('/0.jpg', '/1.jpg') : null

  return (
    <div>
      <div className="aspect-square w-full overflow-hidden rounded-2xl bg-bg">
        {referenceImageUrl && endUrl ? (
          <PhotoAnimation
            startUrl={referenceImageUrl}
            endUrl={endUrl}
            speed={speed}
            playing={playing}
          />
        ) : (
          <ExerciseAnimation animationKey={animationKey} speed={speed} playing={playing} />
        )}
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl
                     bg-ink text-sm font-bold text-white active:scale-[0.98] transition-transform"
        >
          {playing ? '⏸ 일시정지' : '▶ 재생'}
        </button>
        <div className="flex h-10 items-center gap-1 rounded-xl bg-line/70 p-1">
          {SPEEDS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSpeed(s)}
              className={`h-8 rounded-lg px-3 text-[13px] font-bold transition-colors ${
                speed === s ? 'bg-surface text-ink shadow-sm' : 'text-muted'
              }`}
            >
              {s.toFixed(1)}x
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
