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

// 헤더 메뉴. 순서가 곧 화면 순서.
export const NAV = [
  { href: "/places", label: "가볼 곳", desc: "근대 시내, 고군산군도, 호수·공원, 식당·카페, 숙박" },
  { href: "/courses", label: "코스", desc: "반나절, 하루, 1박 2일. 직접 돌아본 순서대로" },
  { href: "/guide", label: "여행 준비", desc: "가는 법, 버스·주차, 배편·물때" },
  { href: "/this-month", label: "이번 달", desc: "축제, 꽃, 제철, 휴무" },
  { href: "/videos", label: "영상", desc: "직접 찍은 군산 영상" },
] as const;

// sitemap.xml에 들어갈 페이지 목록. 내용이 채워진 페이지만 넣는다.
export const PAGES: { path: string; updated: string }[] = [
  { path: "/", updated: "2026-12-10" },
];
