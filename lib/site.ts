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
  // 운영 메일 (네이버 단체회원 계정). 정정 제보·문의를 여기로 받는다.
  email: "gunsan-com@naver.com",
} as const;

// 군산.com 도메인을 붙이고 정식으로 여는 날 Vercel 환경변수 LAUNCHED=1을 넣는다.
// 그 전(확인용 주소)에는 구조를 보려고 모든 메뉴를 보여준다.
export const LAUNCHED = process.env.LAUNCHED === "1";

// 메뉴 전체. 순서가 곧 화면 순서. 자리(주소)는 지금 고정하고,
// 내용이 채워진 메뉴만 on: true로 켠다. 꺼진 메뉴는 주소만 살아 있고 헤더·푸터·홈에 안 보인다.
export const ALL_NAV = [
  { href: "/places", label: "가볼 곳", desc: "근대 시내, 고군산군도, 호수·공원", on: false },
  { href: "/eat", label: "먹고 쉬기", desc: "식당, 카페, 숙박. 직접 가 본 곳만", on: false },
  { href: "/courses", label: "코스", desc: "반나절, 하루, 1박 2일. 직접 돌아본 순서대로", on: false },
  { href: "/guide", label: "여행 준비", desc: "가는 법, 버스·주차, 배편·물때", on: false },
  { href: "/this-month", label: "이번 달", desc: "축제, 꽃, 제철, 휴무", on: false },
] as const;

export type NavHref = (typeof ALL_NAV)[number]["href"];

// 화면에 보이는 메뉴
export const NAV = ALL_NAV.filter((n) => n.on || !LAUNCHED);
export const isOpen = (href: string) => NAV.some((n) => n.href === href);

// 채널 링크. 계정을 만들면 url을 채운다. 비어 있으면 푸터에 안 나온다.
export const SOCIAL: { label: string; url: string }[] = [
  { label: "유튜브", url: "" },
  { label: "인스타그램", url: "" },
  { label: "스레드", url: "" },
  { label: "네이버 블로그", url: "" },
  { label: "네이버 카페", url: "" },
];

// sitemap.xml에 들어갈 페이지 목록. 내용이 채워진 페이지만 넣는다.
export const PAGES: { path: string; updated: string }[] = [
  { path: "/", updated: "2026-12-10" },
];

// 사이트 마지막 업데이트 날짜 (푸터에 표시)
export const LAST_UPDATED = PAGES.map((p) => p.updated).sort().at(-1)!;
