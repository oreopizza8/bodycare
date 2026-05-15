import { motion } from 'motion/react'

// 운동 모드 토글: [맨손 + 밴드] <-> [헬스 기구]
const OPTIONS = [
  { value: 'BODYWEIGHT_BAND', label: '맨손 + 밴드' },
  { value: 'EQUIPMENT', label: '헬스 기구' },
]

export default function ModeToggle({ mode, onChange }) {
  return (
    <div className="flex gap-1 rounded-full bg-line/70 p-1">
      {OPTIONS.map((opt) => {
        const active = mode === opt.value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className="relative flex-1 rounded-full py-2 text-[13px] font-bold"
            aria-pressed={active}
          >
            {active && (
              <motion.span
                layoutId="mode-pill"
                className="absolute inset-0 rounded-full bg-surface shadow-sm"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className={`relative ${active ? 'text-ink' : 'text-muted'}`}>
              {opt.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
