import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// My Body Click - 모바일 우선 PWA. 헬스장 등 오프라인 환경에서도 동작하도록
// 앱 셸 + 운동 데이터 + 에셋을 모두 프리캐시한다.
//
// VITE_BASE: GitHub Pages 등 서브패스 호스팅용 베이스 경로.
//   - 로컬 개발/빌드: 미설정 -> '/' (루트)
//   - GitHub Pages: '/bodycare/' (워크플로에서 주입)
const base = process.env.VITE_BASE || '/'

export default defineConfig({
  base,
  server: { host: true, port: 5173 },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'app-icon.svg'],
      manifest: {
        name: 'My Body Click',
        short_name: 'BodyClick',
        description: '인체 모델을 터치하면 그 부위 운동을 애니메이션으로 보여주는 앱',
        lang: 'ko',
        theme_color: '#ffffff',
        background_color: '#f5f5f7',
        display: 'standalone',
        orientation: 'portrait',
        start_url: base,
        scope: base,
        icons: [
          { src: 'app-icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
          { src: 'app-icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'maskable' },
        ],
      },
      workbox: {
        // SVG 모션 기반이라 무거운 외부 에셋이 없다 -> 앱 전체를 프리캐시
        globPatterns: ['**/*.{js,css,html,svg,json,woff2}'],
        navigateFallback: `${base}index.html`,
        // free-exercise-db 의 실제 자세 참고 사진은 한 번 본 뒤 캐시 -> 헬스장 오프라인에서도 표시
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.origin === 'https://raw.githubusercontent.com',
            handler: 'CacheFirst',
            options: {
              cacheName: 'exercise-reference-images',
              expiration: { maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 60 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
})
