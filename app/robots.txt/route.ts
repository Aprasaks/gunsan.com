import { SITE } from "@/lib/site";

// robots.txt를 직접 쓴다. 다음(Daum) 웹마스터도구는 소유 확인을 robots.txt의 주석 줄로 하기 때문.
// 요청 정보를 읽지 않으므로 빌드 때 정적 파일로 만들어진다.

export function GET() {
  const lines = [
    // 검색엔진과 AI 검색 봇 모두 허용 (구글, 네이버 Yeti, 빙, 다음, ChatGPT, Claude, Perplexity 등)
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${SITE.url}/sitemap.xml`,
  ];
  if (process.env.DAUM_WEBMASTER_TOOL) {
    lines.push("", `#DaumWebMasterTool:${process.env.DAUM_WEBMASTER_TOOL}`);
  }
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
