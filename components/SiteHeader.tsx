import Image from "next/image";
import Link from "next/link";
import { NAV, SITE } from "@/lib/site";

// 서버에서 완성되는 헤더. 모바일 메뉴는 <details>로 열고 닫아 JS 없이도 동작한다.
export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="inner">
        <Link href="/" className="brand" aria-label={`${SITE.name} 홈`}>
          <Image src={SITE.logo} alt="" width={40} height={32} priority />
          <span>{SITE.name}</span>
        </Link>
        {NAV.length > 0 && (
          <>
            <nav className="nav-desktop" aria-label="주 메뉴">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
            </nav>
            <details className="nav-mobile">
              <summary aria-label="메뉴 열기">
                <span className="burger" />
              </summary>
              <nav aria-label="주 메뉴">
                {NAV.map((n) => (
                  <Link key={n.href} href={n.href}>
                    <b>{n.label}</b>
                    <small>{n.desc}</small>
                  </Link>
                ))}
              </nav>
            </details>
          </>
        )}
      </div>
    </header>
  );
}
