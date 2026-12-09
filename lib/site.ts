// 사이트 전체에서 쓰는 기본 정보. 주소는 검색엔진이 읽는 표준 형식(퓨니코드)으로 둔다.
export const SITE = {
  name: "군산닷컴",
  displayUrl: "군산.com",
  url: "https://xn--6e0b287a.com",
  title: "군산닷컴 — 직접 확인한 군산 여행 정보",
  description:
    "군산 여행에 필요한 교통, 장소, 코스 정보를 직접 확인한 날짜와 출처를 붙여 정리합니다.",
  locale: "ko_KR",
  logo: "/logo.png",
} as const;

// sitemap.xml에 들어갈 페이지 목록. 페이지를 만들면 여기에 추가한다.
export const PAGES: { path: string; updated: string }[] = [
  { path: "/", updated: "2026-12-09" },
];
