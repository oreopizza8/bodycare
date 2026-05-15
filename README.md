# My Body Click

인체 모델의 특정 부위를 터치하면, 그 부위를 자극하는 운동 동작을 애니메이션으로 보여주는
**모바일 우선 PWA**. 배포 없이 개인 로컬 환경에서 사용한다.

```
bodycare/
├── backend/    Spring Boot 4 (Java 21) + H2 + REST API  — 운동 데이터의 Source of Truth
├── frontend/   React 19 (Vite) + Tailwind v4 + Motion + PWA  — 실제 사용자 앱
└── docs/       핸드오프 문서 / 데이터 소싱 리서치
```

## 빠른 시작

### 1. 백엔드 (선택 — 개발용 API 서버)

```powershell
cd backend
.\gradlew.bat bootRun          # http://localhost:8080
# 또는 빌드된 jar 실행:
java -jar build\libs\backend-0.0.1-SNAPSHOT.jar
```

주요 엔드포인트:
- `GET /api/exercises` — 전체 운동 (`?bodyPart=SHOULDER&category=EQUIPMENT` 필터 가능, enum 대소문자 무관)
- `GET /api/exercises/{id}` — 단건
- `GET /api/body-parts` — 부위별 운동 수 요약
- `GET /api/health` — 헬스 체크
- `GET /h2-console` — H2 콘솔 (jdbc:h2:mem:bodycare)

### 2. 프론트엔드 (실제 앱)

```powershell
cd frontend
npm install        # 최초 1회
npm run dev        # http://localhost:5173  (휴대폰 접속: 같은 Wi-Fi + PC IP:5173)
npm run build      # dist/ 에 PWA 빌드 산출
npm run preview    # 빌드 결과 미리보기
```

> **백엔드 없이도 동작한다.** 프론트엔드는 백엔드(:8080)가 켜져 있으면 거기서, 꺼져 있으면
> 번들된 스냅샷(`src/data/exercises.json`)에서 데이터를 읽는다. 헬스장 등 오프라인 환경에서는
> PWA 캐시로 앱 전체가 동작한다.

## 테스트

```powershell
# 프론트엔드
cd frontend ; npm run build      # 컴파일 검증
npx eslint .                     # 린트

# 백엔드 — 반드시 run-tests.ps1 사용 (아래 주의사항 참고)
cd backend
powershell -ExecutionPolicy Bypass -File .\run-tests.ps1
```

### ⚠️ 백엔드 테스트 주의사항
프로젝트 경로에 한글(`작업중`)이 있어 **Gradle 9 테스트 워커가 클래스를 못 찾는 환경 버그**가 있다.
`backend\gradlew.bat test` 를 직접 실행하면 `ClassNotFoundException` 으로 실패한다.
대신 `run-tests.ps1` 을 사용하면 ASCII 임시 경로로 복사 후 테스트해 정상 통과한다.
(앱 실행 `bootRun` / `java -jar` 는 한글 경로에서도 문제없다 — 테스트 워커만 영향.)

## 기술 스택
- **Frontend**: React 19, Vite 8, Tailwind CSS v4, Motion(framer-motion) 12, vite-plugin-pwa
- **Backend**: Spring Boot 4.0.6, Java 21, Spring Data JPA, H2 (in-memory), Gradle Wrapper
- **운동 데이터**: 한글 큐레이션 12종(어깨 6 / 코어 6) + free-exercise-db(퍼블릭 도메인) 실제 자세 참고 사진

자세한 배경·결정·상태는 `docs/` 의 핸드오프 문서를 참고.
