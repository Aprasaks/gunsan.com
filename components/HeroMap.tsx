// 첫 화면 3D 군산 지형 영상. 장식용이라 글자 정보는 없고, 움직임을 줄인 설정에서는 정지 그림만 보여준다.
// 원본: ~/Desktop/gunsan-3d (Copernicus DEM → Blender). 10초 반복, 소리 없음.
export default function HeroMap() {
  const label =
    "군산 시내, 새만금 방조제, 고군산군도를 비스듬히 내려다본 3D 지형";
  return (
    <figure className="hero-map">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/hero/gunsan-3d-poster.jpg"
        aria-label={label}
      >
        <source src="/hero/gunsan-3d.webm" type="video/webm" />
        <source src="/hero/gunsan-3d.mp4" type="video/mp4" />
      </video>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="hero-still"
        src="/hero/gunsan-3d-poster.jpg"
        alt={label}
        width={1280}
        height={720}
      />
    </figure>
  );
}
