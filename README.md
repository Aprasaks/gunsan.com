# 군산닷컴 (군산.com)

직접 확인한 군산 여행 정보. Next.js 16 (App Router, 서버 컴포넌트).

## 실행

```bash
npm install
npm run dev
```

## 검색엔진·AI 기본 설정 (1단계)

- `app/layout.tsx` — 제목·설명·canonical·Open Graph·검색엔진 소유 확인 메타태그, WebSite 구조화 데이터
- `app/robots.txt/route.ts` — 모든 검색·AI 봇 허용, sitemap 위치, 다음 웹마스터도구 확인 줄
- `app/sitemap.ts` — `lib/site.ts`의 `PAGES` 목록으로 생성
- 소유 확인 코드는 `.env.example`의 이름으로 Vercel 환경변수에 넣는다

## 지킬 것

1. 사실 정보는 서버 컴포넌트에. `"use client"`는 움직이는 기능에만
2. 사실 데이터를 `useEffect`로 불러오지 않기
3. 시간표·요금을 이미지로 넣지 않기
4. 확인: JS 끄고 열어도 내용이 다 보이면 통과
