import { useState } from 'react'
import Body from 'react-muscle-highlighter'

/**
 * 인터랙티브 보디 맵 — react-muscle-highlighter (MIT) 기반.
 * 전(front) / 후(back) 시점 토글 + 7개 활성 부위.
 *
 *   deltoids                                  -> SHOULDER
 *   abs / obliques                            -> CORE
 *   chest                                     -> CHEST
 *   biceps / triceps / forearm                -> ARM
 *   quadriceps / hamstring / calves /         -> LEG
 *     adductors / tibialis / knees
 *   trapezius / upper-back / lower-back       -> BACK
 *   gluteal                                   -> GLUTE
 *   그 외(목·머리·손·발 등)                     -> 한글 라벨로 '준비 중' 안내
 *
 * BACK / GLUTE 가 선택되면 자동으로 후면 시점으로 전환.
 */

const ACCENT = '#ff6b4a'
const ACCENT_SOFT = '#ffa692'

const PART_SLUGS = {
  SHOULDER: ['deltoids'],
  CORE: ['abs', 'obliques'],
  CHEST: ['chest'],
  ARM: ['biceps', 'triceps', 'forearm'],
  LEG: ['quadriceps', 'hamstring', 'calves', 'adductors'],
  BACK: ['trapezius', 'upper-back', 'lower-back'],
  GLUTE: ['gluteal'],
}

const SLUG_TO_PART = {
  deltoids: 'SHOULDER',
  abs: 'CORE',
  obliques: 'CORE',
  chest: 'CHEST',
  biceps: 'ARM',
  triceps: 'ARM',
  forearm: 'ARM',
  quadriceps: 'LEG',
  hamstring: 'LEG',
  calves: 'LEG',
  adductors: 'LEG',
  tibialis: 'LEG',
  knees: 'LEG',
  trapezius: 'BACK',
  'upper-back': 'BACK',
  'lower-back': 'BACK',
  gluteal: 'GLUTE',
}

const INACTIVE_LABEL = {
  neck: '목',
  head: '머리',
  hair: '머리',
  hands: '손',
  feet: '발',
  ankles: '발목',
}

// 선택된 부위에 따라 자동 전환할 시점
const PART_DEFAULT_SIDE = {
  BACK: 'back',
  GLUTE: 'back',
  SHOULDER: 'front',
  CORE: 'front',
  CHEST: 'front',
  ARM: 'front',
}

export default function BodyMap({ selected, onSelect, onInactive }) {
  const [side, setSide] = useState('front')
  const [lastSelected, setLastSelected] = useState(selected)

  // 선택이 바뀌면 그 부위에 적합한 시점으로 자동 전환 (React 권장: 렌더 중 상태 조정).
  // 이후 사용자가 토글하면 그 선택이 유지됨.
  if (lastSelected !== selected) {
    setLastSelected(selected)
    const def = PART_DEFAULT_SIDE[selected]
    if (def) setSide(def)
  }

  const slugs = PART_SLUGS[selected] || []
  const data = slugs.map((slug) => ({ slug, color: ACCENT, intensity: 1 }))

  const handlePress = (part) => {
    const slug = part?.slug
    if (!slug) return
    const target = SLUG_TO_PART[slug]
    if (target) return onSelect(target)
    const label = INACTIVE_LABEL[slug]
    if (label) onInactive(label)
  }

  const sideBtn = (val, label) => {
    const active = side === val
    return (
      <button
        type="button"
        onClick={() => setSide(val)}
        className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
          active ? 'bg-surface text-ink shadow-sm' : 'text-muted'
        }`}
      >
        {label}
      </button>
    )
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      {/* 전/후 시점 토글 */}
      <div className="absolute right-2 top-2 z-10 flex gap-0.5 rounded-full bg-line/70 p-1">
        {sideBtn('front', '앞')}
        {sideBtn('back', '뒤')}
      </div>

      <Body
        data={data}
        side={side}
        gender="male"
        scale={1.6}
        colors={[ACCENT_SOFT, ACCENT]}
        onBodyPartPress={handlePress}
        defaultFill="#cfd3dc"
        border="#9aa0ad"
      />
    </div>
  )
}
