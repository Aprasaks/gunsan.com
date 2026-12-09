import { SITE } from "@/lib/site";

export default function Home() {
  return (
    <main>
      <h1>{SITE.name}</h1>
      <p>{SITE.description}</p>
      <p>지금은 사이트를 새로 만드는 중이에요.</p>
    </main>
  );
}
