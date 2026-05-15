import bundled from '../data/exercises.json'

// 개발 중에는 Spring Boot 백엔드(:8080)에서, 백엔드가 꺼져 있거나
// 오프라인(헬스장 등)이면 번들된 스냅샷에서 운동 데이터를 가져온다.
const API_BASE = 'http://localhost:8080/api'

export async function loadExercises() {
  try {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 1500)
    const res = await fetch(`${API_BASE}/exercises`, { signal: ctrl.signal })
    clearTimeout(timer)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    if (!Array.isArray(data) || data.length === 0) throw new Error('empty')
    return { source: 'backend', exercises: data }
  } catch {
    // 백엔드 미응답 -> 오프라인 스냅샷 사용 (PWA 캐시로도 제공됨)
    return { source: 'offline', exercises: bundled }
  }
}

// 부위별 운동 수 요약 (보디 맵 표시용) - 클라이언트에서 직접 집계
export function summarizeBodyParts(exercises) {
  const map = new Map()
  for (const ex of exercises) {
    const cur = map.get(ex.bodyPart) || { bodyPart: ex.bodyPart, label: ex.bodyPartLabel, count: 0 }
    cur.count += 1
    map.set(ex.bodyPart, cur)
  }
  return [...map.values()]
}
