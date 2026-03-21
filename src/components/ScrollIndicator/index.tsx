"use client";

import ScrollBar from "./ScrollBar";
import { useScrollContext } from "./ScrollContext";
import { useScrollProgress } from "./useScrollProgress";

type ScrollIndicatorProps = {
  offset?: number;
};

/**
 * 스크롤 인디케이터 컨테이너 컴포넌트
 * 상단(또는 헤더 바로 아래)에 고정되어 스크롤 진행률을 표시
 */
export default function ScrollIndicator({ offset = 0 }: ScrollIndicatorProps) {
  const { element } = useScrollContext();
  const progress = useScrollProgress(element);

  return (
    <div
      className="fixed left-0 right-0 z-[60] h-[2px] bg-transparent pointer-events-none"
      style={{ top: offset }}
    >
      <ScrollBar progress={progress} />
    </div>
  );
}

