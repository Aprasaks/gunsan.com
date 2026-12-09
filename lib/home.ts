// 홈 화면 내용. 확인한 정보가 생기면 여기에 채운다.

// "군산, 얼마나 알고 계세요?" 퀴즈에 나오는 장소 (이름만, 설명·거리·시간 없음)
export const QUIZ_PLACES = [
  "초원사진관",
  "경암동 철길마을",
  "동국사",
  "신흥동 일본식 가옥",
  "군산근대역사박물관",
  "이성당",
  "월명공원",
  "은파호수공원",
  "말랭이마을",
  "새만금방조제",
  "선유도",
  "장자도",
];

// 홈 가이드북 목록 (C안 부분). 하위 페이지가 생기기 전까지는 메뉴 페이지로 연결.
export const GUIDE_COLUMNS = [
  {
    title: "처음이라면",
    href: "/guide",
    items: ["군산 가는 법", "시내에서 움직이기", "언제 가면 좋나", "하루 코스"],
  },
  {
    title: "가볼 곳",
    href: "/places",
    items: ["근대 시내", "고군산군도", "호수·공원", "식당·카페", "숙박"],
  },
  {
    title: "여행 준비",
    href: "/guide",
    items: ["버스·주차", "배편·물때", "비 오는 날", "아이와 함께"],
  },
];

// 이번 달 카드. { title, note, href, checkedAt }
export const THIS_MONTH: { title: string; note: string; href: string; checkedAt: string }[] = [];

// 최근 확인한 정보. { text, href, date }
export const RECENT_CHECKS: { text: string; href: string; date: string }[] = [];
