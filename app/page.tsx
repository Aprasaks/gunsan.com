import Link from "next/link";
import HeroMap from "@/components/HeroMap";
import KnowQuiz from "@/components/KnowQuiz";
import { isOpen } from "@/lib/site";
import {
  GUIDE_COLUMNS,
  QUIZ_PLACES,
  RECENT_CHECKS,
  THIS_MONTH,
} from "@/lib/home";

const month = 12;
const openColumns = GUIDE_COLUMNS.filter((col) => isOpen(col.href));

export default function Home() {
  return (
    <main>
      {/* 1. 훅: 군산, 얼마나 알고 계세요? */}
      <section className="sec hero-quiz">
        <div className="inner hero-grid">
          <div className="hero-text">
            <p className="kicker">군산 테스트</p>
            <h1>군산, 얼마나 알고 계세요?</h1>
            <KnowQuiz places={QUIZ_PLACES} placesOpen={isOpen("/places")} />
          </div>
          <HeroMap />
        </div>
      </section>

      {/* 2. 바로 찾기: 가이드북 목록 */}
      {openColumns.length > 0 && (
        <section className="sec">
          <div className="inner guide-cols">
            {openColumns.map((col) => (
              <div key={col.title}>
                <h2>
                  <Link href={col.href}>{col.title}</Link>
                </h2>
                <ul>
                  {col.items.map((it) => (
                    <li key={it}>
                      <Link href={col.href}>{it}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. 이번 달 */}
      <section className="sec soft">
        <div className="inner">
          <p className="kicker">{month}월</p>
          <h2>이번 달 군산</h2>
          {THIS_MONTH.length ? (
            <div className="cards">
              {THIS_MONTH.map((c) => (
                <Link key={c.title} href={c.href} className="card">
                  <b>{c.title}</b>
                  <span>{c.note}</span>
                  <small>✔ {c.checkedAt} 확인</small>
                </Link>
              ))}
            </div>
          ) : (
            <p className="muted">
              {month}월 정보는 공식 공지와 현장 확인을 마치는 대로 올려요.
            </p>
          )}
        </div>
      </section>

      {/* 4. 최근 확인한 정보 */}
      <section className="sec">
        <div className="inner">
          <h2>최근 확인한 정보</h2>
          {RECENT_CHECKS.length ? (
            <ul className="checks">
              {RECENT_CHECKS.map((r) => (
                <li key={r.text}>
                  <Link href={r.href}>{r.text}</Link>
                  <time dateTime={r.date}>{r.date}</time>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">
              아직 기록이 없어요. 첫 현장 확인부터 날짜와 함께 여기에 쌓여요.
            </p>
          )}
        </div>
      </section>

      {/* 5. 운영자 + 알림 */}
      <section className="sec">
        <div className="inner about-row">
          <div className="author">
            <div className="face" aria-hidden="true" />
            <div>
              <b>군산을 직접 걸어 다니며 씁니다</b>
              <p className="muted">
                사진과 영상도 모두 제가 찍어요. — 군산닷컴 운영자
              </p>
            </div>
          </div>
          <div className="subscribe">
            <div>
              <b>바뀌면 알려드릴게요</b>
              <p>배편·버스·휴무가 바뀌면 알림. 곧 열어요.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
