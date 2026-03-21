"use client";

import { useRef, useEffect, useState, type MouseEvent } from "react";

// section data:
type DashItem = {
  key: string;
  label: string; // "project", "index", "info", "talk"
  route: string;
  gif: string; // e.g. /gifs/project.gif
};

// 화면에 표시할 각 항목 정의
const dashItems: DashItem[] = [
  { key: "project", label: "project", route: "/index", gif: "/gifs/project.gif" },
  { key: "index", label: "index", route: "/index", gif: "/gifs/index.gif" },
  { key: "info", label: "info", route: "/info", gif: "/gifs/info.gif" },
  { key: "talk", label: "talk", route: "/talk", gif: "/gifs/talk.gif" },
];

const speedList = [0.75, 1, 1.25, 1.5];

export default function HomeContent() {
  // 전체 재생속도(배율) cycle state
  const [speedIndex, setSpeedIndex] = useState(1); // 초기 1: 1배속
  // 각 항목 hover 상태
  const [hovered, setHovered] = useState<string | null>(null);

  // 비디오 컨트롤용 ref 배열
  const gifVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // 페이지 어디든 클릭하면 속도 조정 (window 이벤트 붙이기)
  useEffect(() => {
    const handler = (e: Event) => {
      const target = e.target as HTMLElement;
      // GifBox나 그 자식 요소를 클릭한 경우는 속도 조정하지 않음 (네비게이션 방해 방지)
      if (target.closest("[data-gif-box]")) {
        return;
      }
      // label overlay 영역이 아닌 경우에만 속도 조정
      if (!target.closest(".page-label-overlay")) {
        setSpeedIndex((i) => (i + 1) % speedList.length);
      }
    };
    window.addEventListener("click", handler);
    return () => window.removeEventListener("click", handler);
  }, []);

  // speed 변경 시 전체 gif speed 변경
  useEffect(() => {
    gifVideoRefs.current.forEach((video) => {
      if (video) {
        video.playbackRate = speedList[speedIndex];
      }
    });
  }, [speedIndex]);

  // hover/unhover시 재생, 일시정지, "페이지 이름" 애니메이션
  const handleGifMouseEnter = (idx: number) => {
    setHovered(dashItems[idx].key);
    const video = gifVideoRefs.current[idx];
    if (video) video.pause();
  };
  const handleGifMouseLeave = (idx: number) => {
    setHovered(null);
    const video = gifVideoRefs.current[idx];
    if (video) {
      video.play();
    }
  };

  // 첫 등장시 자동 재생 (자동 loop) — 마운트 1회만; 배속은 위 effect에서 반영
  useEffect(() => {
    gifVideoRefs.current.forEach((video) => {
      if (video) {
        video.currentTime = 0;
        video.playbackRate = speedList[speedIndex];
        video.play().catch(() => {});
      }
    });
    // speedIndex 변경은 별도 effect에서 playbackRate로 처리
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // body 스크롤 숨기기 (이 페이지에만 적용)
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    const originalOverflowX = document.body.style.overflowX;
    const originalOverflowY = document.body.style.overflowY;

    document.body.style.overflow = "hidden";
    document.body.style.overflowX = "hidden";
    document.body.style.overflowY = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.overflowX = originalOverflowX;
      document.body.style.overflowY = originalOverflowY;
    };
  }, []);

  // UI
  return (
    <div
      className="flex flex-row items-center justify-center bg-white"
      style={{
        fontFamily: "sans-serif",
        position: "fixed",
        top: "15px",
        left: "15px",
        width: "calc(100vw - 30px)",
        height: "calc(100vh - 30px)",
        overflowX: "hidden",
        overflowY: "hidden",
        userSelect: "none",
      }}
    >
      {/* 배경 대문자(글자): 각 박스마다 배치 */}
      <div className="h-full flex items-center justify-center">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr 1fr 2fr 1fr",
            justifyItems: "center",
            alignItems: "end",
            gap: "clamp(8px, 1vw, 32px)",
          }}
        >
          {/* b */}
          <div className="flex flex-col items-center justify-end relative sm:mb-[1vh]">
            <img
              src="/assets/b.svg"
              alt="b"
              className="h-[clamp(30vh, 50vh, 60vh)] w-auto"
            />
          </div>
          {/* gif 1 */}
          <div
            className="flex flex-col items-center justify-start relative mt-[30px] sm:mt-[10px] top-[1vh] sm:top-0"
            style={{ overflow: "visible" }}
          >
            <GifBox
              idx={0}
              label={dashItems[0].label}
              route={dashItems[0].route}
              gif={dashItems[0].gif}
              hovered={hovered === dashItems[0].key}
              videoRef={(el) => {
                gifVideoRefs.current[0] = el;
              }}
              onMouseEnter={() => handleGifMouseEnter(0)}
              onMouseLeave={() => handleGifMouseLeave(0)}
              onGifClick={() => {
                window.location.href = dashItems[0].route;
              }}
              speed={speedList[speedIndex]}
            />
          </div>
          {/* k */}
          <div className="flex flex-col items-center justify-end relative sm:mb-[1vh]">
            <img
              src="/assets/k.svg"
              alt="k"
              className="h-[clamp(30vh, 50vh, 60vh)] w-auto"
            />
          </div>
          {/* gif 2 */}
          <div
            className="flex flex-col items-center justify-start relative mt-[30px] sm:mt-[10px] top-[1vh] sm:top-0"
            style={{ overflow: "visible" }}
          >
            <GifBox
              idx={1}
              label={dashItems[1].label}
              route={dashItems[1].route}
              gif={dashItems[1].gif}
              hovered={hovered === dashItems[1].key}
              videoRef={(el) => {
                gifVideoRefs.current[1] = el;
              }}
              onMouseEnter={() => handleGifMouseEnter(1)}
              onMouseLeave={() => handleGifMouseLeave(1)}
              onGifClick={() => {
                window.location.href = dashItems[1].route;
              }}
              speed={speedList[speedIndex]}
            />
          </div>
          {/* d */}
          <div className="flex flex-col items-center justify-end relative sm:mb-[1vh]">
            <img
              src="/assets/d.svg"
              alt="d"
              className="h-[clamp(30vh, 50vh, 60vh)] w-auto"
            />
          </div>
          {/* gif 3 */}
          <div
            className="flex flex-col items-center justify-start relative mt-[30px] sm:mt-[10px] top-[1vh] sm:top-0"
            style={{ overflow: "visible" }}
          >
            <GifBox
              idx={2}
              label={dashItems[2].label}
              route={dashItems[2].route}
              gif={dashItems[2].gif}
              hovered={hovered === dashItems[2].key}
              videoRef={(el) => {
                gifVideoRefs.current[2] = el;
              }}
              onMouseEnter={() => handleGifMouseEnter(2)}
              onMouseLeave={() => handleGifMouseLeave(2)}
              onGifClick={() => {
                window.location.href = dashItems[2].route;
              }}
              speed={speedList[speedIndex]}
            />
          </div>
          {/* sh */}
          <div className="flex flex-col items-center justify-end relative sm:mb-[1vh]">
            <img
              src="/assets/sh.svg"
              alt="sh"
              className="h-[clamp(30vh, 50vh, 60vh)] w-auto"
            />
          </div>
          {/* gif 4 */}
          <div
            className="flex flex-col items-center justify-start relative mt-[30px] sm:mt-[10px] top-[1vh] sm:top-0"
            style={{ overflow: "visible" }}
          >
            <GifBox
              idx={3}
              label={dashItems[3].label}
              route={dashItems[3].route}
              gif={dashItems[3].gif}
              hovered={hovered === dashItems[3].key}
              videoRef={(el) => {
                gifVideoRefs.current[3] = el;
              }}
              onMouseEnter={() => handleGifMouseEnter(3)}
              onMouseLeave={() => handleGifMouseLeave(3)}
              onGifClick={() => {
                window.location.href = dashItems[3].route;
              }}
              speed={speedList[speedIndex]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// 개별 박스 컴포넌트: gif 비디오 + overlay 애니메이션 (오류 해결 완료!)
function GifBox({
  idx,
  label,
  route: _route,
  gif: _gif,
  hovered,
  videoRef: _videoRef,
  onMouseEnter,
  onMouseLeave,
  onGifClick,
  speed: _speed,
}: {
  idx: number;
  label: string;
  route: string;
  gif: string;
  hovered: boolean;
  videoRef: (el: HTMLVideoElement | null) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onGifClick: (e?: MouseEvent) => void;
  speed: number;
}) {
  const isLast = idx === 3;
  const thumbSrc = isLast ? "/assets/intro2.gif" : "/assets/intro.gif";
  const sizeClass = isLast
    ? "w-[clamp(70px,16vw,240px)] h-[clamp(70px,16vw,240px)]"
    : "w-[clamp(60px,14vw,200px)] h-[clamp(60px,14vw,200px)]";

  return (
    <div
      className="flex items-center justify-center relative"
      data-gif-box
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <img
        src={thumbSrc}
        alt="intro"
        className={`${sizeClass} cursor-pointer`}
        style={{
          objectFit: "cover",
          opacity: hovered ? 0 : 1,
          transition: "opacity 0.2s ease-in-out",
        }}
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          onGifClick(e);
        }}
      />
      <div
        className="absolute left-1/2 -translate-x-1/2 text-sm sm:text-base font-semibold text-black cursor-pointer transition-opacity duration-200 whitespace-nowrap z-20"
        style={{
          top: "-2.5rem",
          opacity: hovered ? 1 : 0,
          pointerEvents: hovered ? "auto" : "none",
          textShadow: "0 0 2px rgba(255,255,255,0.8)",
        }}
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          onGifClick(e);
        }}
      >
        {label}
      </div>
    </div>
  );
}
