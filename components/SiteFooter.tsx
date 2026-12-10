import Image from "next/image";
import Link from "next/link";
import { LAST_UPDATED, NAV, SITE, SOCIAL } from "@/lib/site";

const channels = SOCIAL.filter((s) => s.url);

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="inner">
        <div className="footer-row">
          <Link href="/" className="footer-brand">
            <Image src={SITE.logo} alt="" width={30} height={24} />
            <b>{SITE.name}</b>
            <span>직접 확인한 군산 여행 정보</span>
          </Link>
          {NAV.length > 0 && (
            <nav className="footer-nav" aria-label="푸터 메뉴">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
            </nav>
          )}
        </div>

        <p className="footer-meta">
          <span>
            직접 가 보거나 공식 공지로 확인한 정보만, 확인한 날짜를 붙여 올려요.
          </span>
          <span>
            마지막 업데이트 <time dateTime={LAST_UPDATED}>{LAST_UPDATED}</time>
          </span>
          <span>
            정보 정정·문의{" "}
            <a
              href={`mailto:${SITE.email}?subject=${encodeURIComponent("[정보 정정] ")}`}
            >
              {SITE.email}
            </a>
          </span>
        </p>

        <div className="footer-row footer-bottom">
          <p>
            © 2026 {SITE.name} ({SITE.displayUrl}) · 글·사진·영상의 저작권은{" "}
            {SITE.name}에 있어요.
          </p>
          {channels.length > 0 && (
            <ul className="social" aria-label="군산닷컴 채널">
              {channels.map((s) => (
                <li key={s.label}>
                  <a href={s.url} rel="me noopener" target="_blank">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
