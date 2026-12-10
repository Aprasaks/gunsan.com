import Image from "next/image";
import Link from "next/link";
import { LAST_UPDATED, NAV, SITE, SOCIAL } from "@/lib/site";

const channels = SOCIAL.filter((s) => s.url);

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="inner">
        {/* 1. 누구인가 + 어디서 또 볼 수 있나 */}
        <div className="footer-top">
          <Link href="/" className="footer-brand">
            <span className="footer-logo">
              <Image src={SITE.logo} alt="" width={36} height={29} />
            </span>
            <span>
              <b>{SITE.name}</b>
              <small>직접 확인한 군산 여행 정보</small>
            </span>
          </Link>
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

        {/* 2. 메뉴 */}
        {NAV.length > 0 && (
          <nav className="footer-nav" aria-label="푸터 메뉴">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
        )}

        {/* 3. 믿을 수 있는 이유 */}
        <div className="footer-trust">
          <div>
            <b>확인 원칙</b>
            <p>
              직접 가 보거나 공식 공지로 확인한 정보만 올리고, 확인한 날짜를
              붙여요.
            </p>
          </div>
          <div>
            <b>마지막 업데이트</b>
            <p>
              <time dateTime={LAST_UPDATED}>{LAST_UPDATED}</time>
            </p>
          </div>
          <div>
            <b>정보가 틀렸나요?</b>
            <p>
              바뀐 시간·요금을 알려주시면 확인 후 고쳐요.{" "}
              <a
                href={`mailto:${SITE.email}?subject=${encodeURIComponent("[정보 정정] ")}`}
              >
                {SITE.email}
              </a>
            </p>
          </div>
        </div>

        {/* 4. 권리 */}
        <p className="footer-copy">
          © 2026 {SITE.name} ({SITE.displayUrl}) · 글·사진·영상은 직접 만들었고,
          저작권은 {SITE.name}에 있어요.
        </p>
      </div>
    </footer>
  );
}
