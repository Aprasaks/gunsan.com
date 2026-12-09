import Image from "next/image";
import { SITE } from "@/lib/site";

export default function Home() {
  return (
    <main>
      <Image
        src={SITE.logo}
        alt={`${SITE.name} 로고: 해, 갈매기, 옛 건물, 배, 바다`}
        width={160}
        height={129}
        priority
      />
      <h1>{SITE.name}</h1>
      <p>{SITE.description}</p>
      <p>지금은 사이트를 새로 만드는 중이에요.</p>
    </main>
  );
}
