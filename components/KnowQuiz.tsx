"use client";

import Link from "next/link";
import { useState } from "react";

// "군산, 얼마나 알고 계세요?" 퀴즈.
// 장소 이름은 서버 렌더링 때 HTML에 그대로 들어가므로 JS 없이도 읽힌다. 누르는 기능만 브라우저에서 동작.
export default function KnowQuiz({ places, placesOpen }: { places: string[]; placesOpen: boolean }) {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (p: string) =>
    setPicked((cur) => (cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p]));

  const n = picked.length;
  const left = places.filter((p) => !picked.includes(p));
  let message: React.ReactNode = "가 본 곳을 눌러 보세요.";
  if (n === 1 && picked[0] === "초원사진관") {
    message = (
      <>
        <b>초원사진관만 보고 가기엔 아까워요.</b> 근대 시내에는 더 많은 곳이 있어요.
        {placesOpen && (
          <>
            {" "}
            <Link href="/places">가볼 곳 보기 →</Link>
          </>
        )}
      </>
    );
  } else if (n > 0 && n <= 3) {
    message = (
      <>
        <b>{n}곳 가 봤네요.</b> 다음엔 {left.slice(0, 2).join(", ")} 어때요?
      </>
    );
  } else if (n > 3 && n <= 8) {
    message = (
      <>
        <b>{n}곳! 꽤 아시네요.</b> 아직 안 가 본 곳: {left.slice(0, 3).join(", ")}
      </>
    );
  } else if (n > 8) {
    message = (
      <>
        <b>{n}곳, 군산 고수예요.</b> 바뀐 정보 알림이 열리면 받아 보세요.
      </>
    );
  }

  return (
    <div className="quiz">
      <ul className="chips" aria-label="군산 장소 목록">
        {places.map((p) => (
          <li key={p}>
            <button
              type="button"
              className={picked.includes(p) ? "chip on" : "chip"}
              aria-pressed={picked.includes(p)}
              onClick={() => toggle(p)}
            >
              {p}
            </button>
          </li>
        ))}
      </ul>
      <div className="meter" aria-hidden="true">
        <div style={{ width: `${(n / places.length) * 100}%` }} />
      </div>
      <p className="quiz-result" aria-live="polite">
        {message}
      </p>
    </div>
  );
}
