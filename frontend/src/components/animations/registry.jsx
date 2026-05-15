/* eslint-disable react-refresh/only-export-components --
   레지스트리 파일: 컴포넌트와 조회 함수(getAnimation)를 함께 export 한다. */
import { createElement } from 'react'
import { motion } from 'motion/react'

/**
 * 운동 동작 SVG 모션 컴포넌트 레지스트리 — 근육질 피규어 버전.
 * - 졸라맨이 아니라 근육이 잡힌 인체로 동작을 표현한다.
 * - 어깨 운동은 삼각근/팔을, 코어 운동은 복근(상체)을 강조색으로 표시한다.
 * - 모든 컴포넌트 시그니처: ({ speed, playing })
 * - animationKey 와 1:1 매핑. 백엔드 Exercise.animationKey 값과 동일하게 유지할 것.
 */

const BODY = '#b9bdc9' // 정지된 근육
const BODYDK = '#8f94a3' // 근육 음영/분할선
const LIMB = '#ff6b4a' // 운동으로 자극되는 근육 (강조)
const LIMBDK = '#d9512b' // 강조 근육 음영/분할선
const GEAR = '#3a3a3c' // 기구 / 밴드
const GROUND = '#e3e4e9'

const DK = (c) => (c === LIMB ? LIMBDK : BODYDK)

// 반복 트랜지션: 키프레임 [a,b] + reverse 로 1회 반복 동작
const tr = (speed, playing, dur = 1.8) => ({
  duration: dur / (speed || 1),
  ease: 'easeInOut',
  repeat: playing ? Infinity : 0,
  repeatType: 'reverse',
})

const pivot = (x, y) => ({
  transformBox: 'view-box',
  transformOrigin: `${x}px ${y}px`,
})

const Frame = ({ children }) => (
  <svg viewBox="0 0 200 200" width="100%" height="100%" role="img">
    {children}
  </svg>
)

// --- 근육질 피규어 프리미티브 ----------------------------------------------

// 근육 한 마디: 굵은 캡슐 + 근육 벌지 + 음영
function muscle(x1, y1, x2, y2, color = BODY, w = 15) {
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const len = Math.hypot(x2 - x1, y2 - y1)
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <ellipse
        cx={mx}
        cy={my}
        rx={len * 0.3}
        ry={w * 0.62}
        fill={color}
        transform={`rotate(${ang} ${mx} ${my})`}
      />
      <ellipse
        cx={mx}
        cy={my}
        rx={len * 0.17}
        ry={w * 0.32}
        fill={DK(color)}
        opacity="0.4"
        transform={`rotate(${ang} ${mx} ${my})`}
      />
    </g>
  )
}

function head(cx, cy, r = 13) {
  return <circle cx={cx} cy={cy} r={r} fill={BODY} />
}

// 삼각근 캡 (어깨)
function delt(x, y, color = BODY, r = 9.5) {
  return <circle cx={x} cy={y} r={r} fill={color} />
}

// V자 근육질 상체: 어깨(sx,sy) -> 골반(hx,hy). 복근/중앙선 표시. 어느 방향이든 동작.
function torso(sx, sy, hx, hy, color = BODY, abs = true) {
  const ang = Math.atan2(hy - sy, hx - sx)
  const px = Math.cos(ang + Math.PI / 2)
  const py = Math.sin(ang + Math.PI / 2)
  const sw = 25
  const ww = 14
  const at = (t, w) => [sx + (hx - sx) * t + px * w, sy + (hy - sy) * t + py * w]
  const a = at(0, -sw)
  const b = at(0, sw)
  const c = at(1, -ww)
  const d = at(1, ww)
  const path =
    `M ${a[0]},${a[1]} L ${c[0]},${c[1]} Q ${hx},${hy} ${d[0]},${d[1]} ` +
    `L ${b[0]},${b[1]} Q ${sx},${sy} ${a[0]},${a[1]} Z`
  const cl0 = at(0.16, 0)
  const cl1 = at(0.84, 0)
  return (
    <g>
      <path d={path} fill={color} />
      <line
        x1={cl0[0]}
        y1={cl0[1]}
        x2={cl1[0]}
        y2={cl1[1]}
        stroke={DK(color)}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      {abs &&
        [0.4, 0.58, 0.76].map((t, i) => {
          const l = at(t, -10)
          const r = at(t, 10)
          return (
            <line
              key={i}
              x1={l[0]}
              y1={l[1]}
              x2={r[0]}
              y2={r[1]}
              stroke={DK(color)}
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.5"
            />
          )
        })}
    </g>
  )
}

// 정면 서있는 다리 한 쌍 (정지)
function standingLegs(hipX, hipY) {
  return (
    <g>
      {muscle(hipX, hipY, hipX - 15, hipY + 30, BODY, 17)}
      {muscle(hipX - 15, hipY + 28, hipX - 17, hipY + 58, BODY, 13)}
      {muscle(hipX, hipY, hipX + 15, hipY + 30, BODY, 17)}
      {muscle(hipX + 15, hipY + 28, hipX + 17, hipY + 58, BODY, 13)}
    </g>
  )
}

/* ----------------------------- 어깨 ----------------------------- */

// 1. 밴드 사이드 레터럴 레이즈 — 삼각근 강조, 양팔을 옆으로
function BandLateralRaise({ speed, playing }) {
  return (
    <Frame>
      {muscle(58, 172, 142, 172, GEAR, 6)}
      {standingLegs(100, 116)}
      {head(100, 36)}
      {torso(100, 56, 100, 118, BODY)}
      <motion.g style={pivot(82, 60)} animate={{ rotate: playing ? [10, -86] : 10 }} transition={tr(speed, playing)}>
        {muscle(82, 60, 82, 116, LIMB, 14)}
        {delt(82, 60, LIMB)}
      </motion.g>
      <motion.g style={pivot(118, 60)} animate={{ rotate: playing ? [-10, 86] : -10 }} transition={tr(speed, playing)}>
        {muscle(118, 60, 118, 116, LIMB, 14)}
        {delt(118, 60, LIMB)}
      </motion.g>
    </Frame>
  )
}

// 2. 벽 밀기 어깨 스트레칭 — 벽에 손을 대고 몸통을 반대로 회전
function WallPushStretch({ speed, playing }) {
  return (
    <Frame>
      <rect x="150" y="18" width="15" height="164" rx="3" fill={GROUND} />
      {standingLegs(100, 118)}
      <motion.g style={pivot(100, 120)} animate={{ rotate: playing ? [0, -30] : 0 }} transition={tr(speed, playing, 2.6)}>
        {head(100, 44)}
        {torso(100, 62, 100, 120, BODY)}
        {muscle(100, 72, 150, 70, LIMB, 13)}
        {delt(100, 72, LIMB)}
      </motion.g>
    </Frame>
  )
}

// 3. 밴드 페이스 풀 — 밴드를 얼굴 쪽으로, 견갑골을 모으며
function BandFacePull({ speed, playing }) {
  return (
    <Frame>
      {standingLegs(100, 116)}
      {head(100, 36)}
      {torso(100, 56, 100, 118, BODY)}
      <motion.g animate={{ x: playing ? [34, 0] : 34 }} transition={tr(speed, playing, 1.4)}>
        {muscle(58, 48, 100, 58, GEAR, 5)}
        {muscle(142, 48, 100, 58, GEAR, 5)}
      </motion.g>
      <motion.g style={pivot(83, 58)} animate={{ rotate: playing ? [-22, 33] : -22 }} transition={tr(speed, playing, 1.4)}>
        {muscle(83, 58, 58, 48, LIMB, 13)}
        {delt(83, 58, LIMB)}
      </motion.g>
      <motion.g style={pivot(117, 58)} animate={{ rotate: playing ? [22, -33] : 22 }} transition={tr(speed, playing, 1.4)}>
        {muscle(117, 58, 142, 48, LIMB, 13)}
        {delt(117, 58, LIMB)}
      </motion.g>
    </Frame>
  )
}

// 4. 머신 숄더 프레스 — 어깨 높이에서 머리 위로
function ShoulderPress({ speed, playing }) {
  return (
    <Frame>
      <rect x="60" y="150" width="80" height="14" rx="4" fill={GROUND} />
      <rect x="94" y="120" width="12" height="34" rx="4" fill={GROUND} />
      {head(100, 50)}
      {torso(100, 66, 100, 124, BODY)}
      {muscle(88, 124, 80, 152, BODY, 15)}
      {muscle(112, 124, 120, 152, BODY, 15)}
      <motion.g animate={{ y: playing ? [0, -32] : 0 }} transition={tr(speed, playing, 1.6)}>
        {delt(78, 74, LIMB)}
        {delt(122, 74, LIMB)}
        {muscle(78, 74, 78, 98, LIMB, 13)}
        {muscle(122, 74, 122, 98, LIMB, 13)}
        <rect x="58" y="42" width="84" height="12" rx="6" fill={GEAR} />
      </motion.g>
    </Frame>
  )
}

// 5. 덤벨 프론트 레이즈 — 측면 시점, 팔을 앞으로
function DumbbellFrontRaise({ speed, playing }) {
  return (
    <Frame>
      {muscle(96, 118, 84, 170, BODY, 16)}
      {muscle(96, 118, 104, 170, BODY, 16)}
      {head(96, 40)}
      {torso(96, 56, 96, 120, BODY)}
      <motion.g style={pivot(96, 62)} animate={{ rotate: playing ? [6, 92] : 6 }} transition={tr(speed, playing)}>
        {delt(96, 62, LIMB)}
        {muscle(96, 62, 96, 118, LIMB, 14)}
        <circle cx="96" cy="122" r="11" fill={GEAR} />
      </motion.g>
    </Frame>
  )
}

// 6. 도어웨이 어깨 스트레칭 — 문틀에 팔을 대고 몸을 앞으로
function DoorwayStretch({ speed, playing }) {
  return (
    <Frame>
      <rect x="44" y="16" width="13" height="166" rx="3" fill={GROUND} />
      <motion.g style={pivot(98, 150)} animate={{ rotate: playing ? [0, 20] : 0 }} transition={tr(speed, playing, 2.6)}>
        {muscle(98, 120, 92, 170, BODY, 16)}
        {muscle(98, 120, 110, 170, BODY, 16)}
        {head(102, 46)}
        {torso(100, 62, 98, 122, BODY)}
        {muscle(101, 74, 57, 60, LIMB, 13)}
        {delt(101, 74, LIMB)}
      </motion.g>
    </Frame>
  )
}

/* ----------------------------- 코어 ----------------------------- */

// 7. 펠빅 틸트 — 누운 자세에서 골반을 말아 올림 (복근 강조)
function PelvicTilt({ speed, playing }) {
  return (
    <Frame>
      <line x1="18" y1="160" x2="182" y2="160" stroke={GROUND} strokeWidth="6" strokeLinecap="round" />
      {head(44, 130)}
      {muscle(60, 138, 64, 152, BODY, 11)}
      {torso(70, 134, 112, 140, LIMB, true)}
      <motion.g style={pivot(112, 140)} animate={{ rotate: playing ? [0, -16] : 0 }} transition={tr(speed, playing, 2.4)}>
        {muscle(112, 140, 140, 110, LIMB, 16)}
        {muscle(140, 110, 150, 152, BODY, 13)}
        <circle cx="113" cy="139" r="9" fill={LIMB} />
      </motion.g>
    </Frame>
  )
}

// 8. 플랭크 — 일직선 유지, 복근 강조 (미세한 흔들림)
function Plank({ speed, playing }) {
  return (
    <Frame>
      <line x1="18" y1="162" x2="182" y2="162" stroke={GROUND} strokeWidth="6" strokeLinecap="round" />
      <motion.g style={pivot(150, 152)} animate={{ rotate: playing ? [-2.2, 2.2] : 0 }} transition={tr(speed, playing, 1.6)}>
        {head(152, 96)}
        {torso(140, 102, 66, 114, LIMB, true)}
        {muscle(66, 114, 52, 158, BODY, 15)}
        {muscle(40, 158, 64, 158, BODY, 11)}
        {muscle(134, 106, 134, 152, BODY, 13)}
        {muscle(134, 152, 150, 154, BODY, 11)}
      </motion.g>
    </Frame>
  )
}

// 9. 밴드 러시안 트위스트 — 앉아서 몸통을 좌우로 회전 (복근 강조)
function BandRussianTwist({ speed, playing }) {
  return (
    <Frame>
      <rect x="158" y="68" width="13" height="84" rx="3" fill={GROUND} />
      {muscle(100, 150, 70, 122, BODY, 16)}
      {muscle(70, 122, 64, 96, BODY, 13)}
      {muscle(100, 150, 130, 122, BODY, 16)}
      {muscle(130, 122, 136, 96, BODY, 13)}
      <motion.g style={pivot(100, 150)} animate={{ rotate: playing ? [-28, 28] : -28 }} transition={tr(speed, playing, 1.6)}>
        {head(100, 74)}
        {torso(100, 90, 100, 148, LIMB, true)}
        {muscle(100, 106, 132, 116, BODY, 12)}
        {muscle(132, 116, 162, 108, GEAR, 5)}
      </motion.g>
    </Frame>
  )
}

// 10. 데드버그 — 누워서 반대쪽 팔/다리를 뻗음 (복근 강조)
function DeadBug({ speed, playing }) {
  return (
    <Frame>
      <line x1="18" y1="152" x2="182" y2="152" stroke={GROUND} strokeWidth="6" strokeLinecap="round" />
      {head(152, 118)}
      {torso(138, 120, 62, 122, LIMB, true)}
      <motion.g style={pivot(135, 122)} animate={{ rotate: playing ? [0, 80] : 0 }} transition={tr(speed, playing, 2.2)}>
        {muscle(135, 122, 135, 82, LIMB, 13)}
      </motion.g>
      <motion.g style={pivot(64, 122)} animate={{ rotate: playing ? [0, -68] : 0 }} transition={tr(speed, playing, 2.2)}>
        {muscle(64, 122, 40, 150, LIMB, 15)}
      </motion.g>
      {muscle(135, 122, 158, 90, BODY, 13)}
      {muscle(64, 122, 70, 84, BODY, 15)}
    </Frame>
  )
}

// 11. 케이블 크런치 — 무릎 꿇고 복근을 말아 상체를 굽힘 (복근 강조)
function CableCrunch({ speed, playing }) {
  return (
    <Frame>
      <rect x="150" y="12" width="13" height="172" rx="3" fill={GROUND} />
      {muscle(70, 120, 100, 150, BODY, 16)}
      {muscle(70, 120, 100, 152, BODY, 13)}
      <motion.g style={pivot(80, 120)} animate={{ rotate: playing ? [0, 50] : 0 }} transition={tr(speed, playing, 1.8)}>
        {head(82, 66)}
        {torso(82, 80, 80, 122, LIMB, true)}
        {muscle(82, 92, 110, 58, BODY, 12)}
        <line x1="110" y1="58" x2="156" y2="38" stroke={GEAR} strokeWidth="3" />
      </motion.g>
    </Frame>
  )
}

// 12. 캡틴 체어 레그 레이즈 — 매달려 무릎을 가슴 쪽으로 (복근 강조)
function CaptainsChair({ speed, playing }) {
  return (
    <Frame>
      <rect x="58" y="38" width="84" height="12" rx="4" fill={GROUND} />
      <rect x="60" y="50" width="11" height="38" rx="3" fill={GROUND} />
      <rect x="129" y="50" width="11" height="38" rx="3" fill={GROUND} />
      {head(100, 60)}
      {muscle(84, 54, 100, 80, BODY, 12)}
      {muscle(116, 54, 100, 80, BODY, 12)}
      {torso(100, 76, 100, 130, LIMB, true)}
      <motion.g style={pivot(100, 130)} animate={{ rotate: playing ? [0, -80] : 0 }} transition={tr(speed, playing, 1.8)}>
        {muscle(100, 130, 100, 168, LIMB, 17)}
        {muscle(100, 166, 84, 186, LIMB, 13)}
      </motion.g>
    </Frame>
  )
}

const REGISTRY = {
  'band-lateral-raise': BandLateralRaise,
  'wall-push-stretch': WallPushStretch,
  'band-face-pull': BandFacePull,
  'shoulder-press': ShoulderPress,
  'dumbbell-front-raise': DumbbellFrontRaise,
  'doorway-stretch': DoorwayStretch,
  'pelvic-tilt': PelvicTilt,
  'plank': Plank,
  'band-russian-twist': BandRussianTwist,
  'dead-bug': DeadBug,
  'cable-crunch': CableCrunch,
  'captains-chair': CaptainsChair,
}

// 등록되지 않은 키일 때의 안전한 대체
function Fallback({ speed, playing }) {
  return (
    <Frame>
      {head(100, 60)}
      <motion.g
        style={pivot(100, 120)}
        animate={{ scale: playing ? [1, 1.08] : 1 }}
        transition={tr(speed, playing, 1.2)}
      >
        {torso(100, 78, 100, 150, LIMB, true)}
      </motion.g>
    </Frame>
  )
}

export function getAnimation(key) {
  return REGISTRY[key] || Fallback
}

// animationKey 로 내장 모션 컴포넌트를 골라 렌더하는 래퍼.
export function ExerciseAnimation({ animationKey, speed, playing }) {
  return createElement(getAnimation(animationKey), { speed, playing })
}

export const ANIMATION_KEYS = Object.keys(REGISTRY)
