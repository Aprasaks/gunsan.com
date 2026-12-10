import Link from "next/link";
import { NAV, SITE, SOCIAL } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="inner">
        <div className="footer-cols">
          {NAV.map((n) => (
            <div key={n.href}>
              <Link href={n.href}>
                <b>{n.label}</b>
              </Link>
              <p>{n.desc}</p>
            </div>
          ))}
        </div>
        {SOCIAL.some((s) => s.url) && (
          <ul className="social">
            {SOCIAL.filter((s) => s.url).map((s) => (
              <li key={s.label}>
                <a href={s.url} rel="me noopener" target="_blank">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        )}
        <div className="footer-note">
          <p>
            <b>확인 원칙.</b> 모든 정보는 직접 가 보거나 공식 공지로 확인하고, 확인한
            날짜를 붙입니다. 글과 사진·영상은 직접 촬영합니다.
          </p>
          <p>정보가 틀렸다면 알려주세요. 연락 창구는 준비 중이에요.</p>
          <p className="copy">
            © 2026 {SITE.name} ({SITE.displayUrl})
          </p>
        </div>
      </div>
    </footer>
  );
}
