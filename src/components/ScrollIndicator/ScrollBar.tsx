"use client";

import { useEffect, useRef } from "react";

type ScrollBarProps = {
  progress: number;
};

/**
 * 스크롤 진행률을 시각적으로 표시하는 블랙 막대 컴포넌트
 * requestAnimationFrame을 사용하여 부드러운 애니메이션 구현
 */
export default function ScrollBar({ progress }: ScrollBarProps) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    // requestAnimationFrame 내에서 직접 DOM 업데이트 (프레임마다 정확히 업데이트)
    const rafId = requestAnimationFrame(() => {
      bar.style.width = `${progress * 100}%`;
    });

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [progress]);

  return (
    <div
      ref={barRef}
      className="h-full bg-black will-change-[width]"
      style={{ width: "0%" }}
    />
  );
}

