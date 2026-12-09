import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import "./globals.css";

const env = process.env;

// 검색엔진 소유 확인 코드. 값은 Vercel 환경변수로 넣는다(없으면 태그를 만들지 않음).
const otherVerification: Record<string, string> = {};
if (env.NAVER_SITE_VERIFICATION)
  otherVerification["naver-site-verification"] = env.NAVER_SITE_VERIFICATION;
if (env.BING_SITE_VERIFICATION)
  otherVerification["msvalidate.01"] = env.BING_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    siteName: SITE.name,
    url: "/",
    title: SITE.title,
    description: SITE.description,
    images: [{ url: SITE.logo, alt: `${SITE.name} 로고` }],
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: env.GOOGLE_SITE_VERIFICATION || undefined,
    other: otherVerification,
  },
};

// 사이트가 무엇인지 검색엔진·AI에 알려주는 구조화 정보
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      name: SITE.name,
      alternateName: SITE.displayUrl,
      url: SITE.url,
      inLanguage: "ko-KR",
      description: SITE.description,
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}${SITE.logo}`,
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
