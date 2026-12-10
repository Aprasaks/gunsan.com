import Link from "next/link";
import { ALL_NAV, type NavHref } from "@/lib/site";

// 아직 내용이 없는 메뉴 페이지의 공통 모양. 내용이 채워지면 각 페이지가 이걸 대신한다.
export default function MenuPage({ href }: { href: NavHref }) {
  const item = ALL_NAV.find((n) => n.href === href)!;
  return (
    <main className="page">
      <h1>{item.label}</h1>
      <p className="lead">{item.desc}</p>
      <div className="empty">
        <p>
          <b>지금 채우는 중이에요.</b> 직접 가서 확인한 정보만 올리기 때문에, 현장 확인이
          끝난 곳부터 하나씩 여기에 쌓여요.
        </p>
        <Link href="/">← 홈으로</Link>
      </div>
    </main>
  );
}
