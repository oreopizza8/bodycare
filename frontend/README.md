# My Body Click — Frontend

React 19 + Vite + Tailwind v4 + Motion + PWA. 실제 사용자 앱.

```powershell
npm install      # 최초 1회
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # PWA 프로덕션 빌드 -> dist/
npm run preview  # 빌드 결과 미리보기 (오프라인/PWA 동작 확인은 여기서)
npx eslint .     # 린트
```

- 백엔드(:8080)가 켜져 있으면 API 에서, 꺼져 있으면 번들 `src/data/exercises.json` 에서 데이터를 읽는다.
- 휴대폰에서 보려면: PC 와 같은 Wi-Fi 에서 `http://<PC-IP>:5173` 접속.
- 구조·실행·주의사항 전체는 상위 `../README.md` 와 `../docs/` 의 핸드오프 문서 참고.
