import type { Metadata } from "next";
import MenuPage from "@/components/MenuPage";

// 내용이 채워지기 전까지는 검색 결과에 내보내지 않는다 (sitemap에도 없음).
export const metadata: Metadata = {
  title: "코스",
  alternates: { canonical: "/courses" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return <MenuPage href="/courses" />;
}
