import { useEffect, useState } from "react";

/**
 * 스크롤 진행률을 계산하는 커스텀 훅
 * requestAnimationFrame을 사용하여 성능 최적화
 * @returns 스크롤 진행률 (0 ~ 1)
 */
export function useScrollProgress(target?: HTMLElement | null) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const scrollTarget = target ?? window;
    const isWindowTarget = scrollTarget === window;

    const calculateProgress = () => {
      let scrollTop: number;
      let scrollHeight: number;
      let clientHeight: number;

      if (isWindowTarget) {
        scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        scrollHeight = document.documentElement.scrollHeight;
        clientHeight = window.innerHeight || document.documentElement.clientHeight;
      } else if (scrollTarget instanceof HTMLElement) {
        scrollTop = scrollTarget.scrollTop;
        scrollHeight = scrollTarget.scrollHeight;
        clientHeight = scrollTarget.clientHeight;
      } else {
        scrollTop = 0;
        scrollHeight = 0;
        clientHeight = 1;
      }

      const scrollableHeight = scrollHeight - clientHeight;

      const progress =
        scrollableHeight > 0 ? scrollTop / scrollableHeight : 0;

      // 0과 1 사이로 제한
      return Math.max(0, Math.min(1, progress));
    };

    // 업데이트 함수: requestAnimationFrame 내에서 상태 업데이트
    const updateProgress = () => {
      const newProgress = calculateProgress();
      setProgress(newProgress);
    };

    // 초기 계산
    updateProgress();

    // 스크롤 이벤트 리스너 추가 (requestAnimationFrame으로 최적화)
    // 프레임당 한 번만 계산하여 GPU가 부드럽게 렌더링하도록 조절
    let rafId: number | null = null;
    const handleScroll = () => {
      // 이미 예약된 프레임이 있으면 취소
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      
      // 새로운 프레임 요청 (프레임당 한 번만 계산)
      rafId = requestAnimationFrame(updateProgress);
    };

    // resize 이벤트도 requestAnimationFrame으로 처리
    const handleResize = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      rafId = requestAnimationFrame(updateProgress);
    };

    const scrollEventTarget =
      isWindowTarget || !(scrollTarget instanceof HTMLElement)
        ? window
        : scrollTarget;

    scrollEventTarget.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    if (isWindowTarget) {
      window.addEventListener("resize", handleResize, { passive: true });
    }

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      scrollEventTarget.removeEventListener("scroll", handleScroll);
      if (isWindowTarget) {
        window.removeEventListener("resize", handleResize);
      }
    };
  }, [target]);

  return progress;
}

