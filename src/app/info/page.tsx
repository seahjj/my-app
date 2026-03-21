// 오류가 나는 이유는 아래 style 부분에서 잘못된 문법 때문입니다. 
// style 오브젝트 내에서 CSS를 작성할 때, 자바스크립트 객체 문법이어야 하고,
// "border: 1px solid red," 같은 CSS string이 아니라, 객체 식으로 작성해야 합니다.
// 즉, { border: '1px solid red' } 형식이어야 하고, 아래처럼 고치면 에러가 사라집니다.

"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { letteringSVGs } from "../../data/letters";

// 물리 엔진 파라미터
const GRAVITY = 0.5; // 중력 가속도
const BOUNCE = 0.5; // 바운스 계수 (0~1)
const FRICTION = 0.9; // 마찰 계수
const STOP_THRESHOLD = 1.0; // 멈춤 임계값
const ACTIVATION_DELAY = 600; // SVG가 순차적으로 떨어지는 간격(ms)

type FallingSVG = {
  id: string;
  src: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  width: number;
  height: number;
  isStopped?: boolean;
  isDragging?: boolean;
  isActive?: boolean;
};

export default function InfoPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallingSVGs, setFallingSVGs] = useState<FallingSVG[]>([]);
  const animationRef = useRef<number | null>(null);
  const activationTimeouts = useRef<number[]>([]);
  const activationRunId = useRef(0);
  const lettersSignature = useMemo(() => letteringSVGs.join("|"), [letteringSVGs]);
  const dragRef = useRef<{
    svgId: string | null;
    offsetX: number;
    offsetY: number;
  } | null>(null);

  // Helper: 안전하게 container 크기를 얻는다.
  const getContainerSize = () => {
    const el = containerRef.current;
    return el
      ? { width: el.clientWidth || window.innerWidth, height: el.clientHeight || window.innerHeight }
      : { width: window.innerWidth, height: window.innerHeight };
  };

  // 여러 SVG가 화면 밖에 나가버리지 않도록 container가 준비된 후 초기화
  useEffect(() => {
    const { width: containerWidth, height: containerHeight } = getContainerSize();

    const count = Math.max(1, letteringSVGs.length);
    const horizontalStep = containerWidth / (count + 1);

    const initialSVGs: FallingSVG[] = letteringSVGs.map((src, index) => {
      const baseX = horizontalStep * (index + 1);
      const jitter = (Math.random() - 0.5) * horizontalStep * 0.4;

      const width = 150 + Math.random() * 80;
      const height = 60 + Math.random() * 40;

      return {
        id: `svg-${index}`,
        src,
        x: Math.max(40, Math.min(baseX + jitter - width / 2, containerWidth - width - 40)),
        y: -200 - Math.random() * 120,
        vx: (Math.random() - 0.5) * 2,
        vy: Math.random() * 2 + 1,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        width,
        height,
        isActive: false,
      };
    });

    if (process.env.NODE_ENV !== "production") {
      console.log("[InfoPage] initialize falling SVGs", {
        count: initialSVGs.length,
        timestamp: performance.now(),
      });
    }

    setFallingSVGs(initialSVGs);

    if (process.env.NODE_ENV !== "production") {
      console.log("[InfoPage] initialize falling SVGs", {
        count: initialSVGs.length,
        timestamp: performance.now(),
      });
    }

    // 기존에 등록된 타임아웃 정리
    activationTimeouts.current.forEach((id) => window.clearTimeout(id));
    activationTimeouts.current = [];
    const runId = ++activationRunId.current;

    const activateIndex = (targetIndex: number) => {
      setFallingSVGs((prev) => {
        if (activationRunId.current !== runId) return prev;

        const { width: containerWidth } = getContainerSize();
        const horizontalStep = containerWidth / (Math.max(1, prev.length) + 1);
        const baseX = horizontalStep * (targetIndex + 1);
        const jitter = (Math.random() - 0.5) * horizontalStep * 0.4;

        return prev.map((svg, idx) => {
          if (idx !== targetIndex) return svg;

          if (process.env.NODE_ENV !== "production") {
            console.log("[InfoPage] activate", { runId, targetIndex, timestamp: performance.now() });
          }

          return {
            ...svg,
            x: Math.max(40, Math.min(baseX + jitter - svg.width / 2, containerWidth - svg.width - 40)),
            y: -200 - Math.random() * 120,
            vx: (Math.random() - 0.5) * 2,
            vy: Math.random() * 2 + 1,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 10,
            isActive: true,
            isStopped: false,
          };
        });
      });
    };

    initialSVGs.forEach((_, index) => {
      const delay = index * ACTIVATION_DELAY;
      const timeoutId = window.setTimeout(() => {
        activationTimeouts.current = activationTimeouts.current.filter((id) => id !== timeoutId);
        if (activationRunId.current !== runId) return;
        activateIndex(index);
      }, delay);

      activationTimeouts.current.push(timeoutId);
    });

    return () => {
      activationTimeouts.current.forEach((id) => window.clearTimeout(id));
      activationTimeouts.current = [];
    };
  }, [lettersSignature]);

  // 화면 리사이즈/회전시 멈춘 SVG 다시 떨어뜨림, 위치도 다시 잡아줌
  useEffect(() => {
    const handleResize = () => {
      const { width: containerWidth, height: containerHeight } = getContainerSize();
      setFallingSVGs((prev) =>
        prev.map((svg) => {
          // 이미 멈춘 것만 화면 위에서 다시 떨어뜨린다
          if (svg.isStopped) {
            return {
              ...svg,
              x: Math.random() * Math.max(1, containerWidth - 200) + 100,
              y: -100 - Math.random() * 200,
              vx: (Math.random() - 0.5) * 2,
              vy: Math.random() * 2 + 1,
              rotation: Math.random() * 360,
              rotationSpeed: (Math.random() - 0.5) * 10,
              isStopped: false,
            };
          }
          // 이미 화면 밖에 나간 놈도 새로 떨어뜨려줌
          if (svg.y > containerHeight + 100) {
            return {
              ...svg,
              x: Math.random() * Math.max(1, containerWidth - 200) + 100,
              y: -100 - Math.random() * 200,
              vx: (Math.random() - 0.5) * 2,
              vy: Math.random() * 2 + 1,
              rotation: Math.random() * 360,
              rotationSpeed: (Math.random() - 0.5) * 10,
              isStopped: false,
            };
          }
          // 현재 위치가 새 화면 크기 범위에 안 맞으면 reposition
          return {
            ...svg,
            x: Math.max(0, Math.min(svg.x, containerWidth - svg.width)),
            y: Math.max(0, Math.min(svg.y, containerHeight - svg.height)),
          };
        })
      );
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
  }, []);

  // 메인 애니메이션 루프
  useEffect(() => {
    const animate = () => {
      const { width: containerWidth, height: containerHeight } = getContainerSize();

      setFallingSVGs((prev) =>
        prev.map((svg) => {
          // 드래그 중이거나 멈췄으면 skip
          if (!svg.isActive || svg.isDragging || svg.isStopped) return svg;

          let newX = svg.x + svg.vx;
          let newY = svg.y + svg.vy;
          let newVx = svg.vx * FRICTION;
          let newVy = svg.vy + GRAVITY;
          let newRotation = svg.rotation + svg.rotationSpeed;
          let newRotationSpeed = svg.rotationSpeed;
          let isStopped = false;

          // 바닥 충돌
          if (newY + svg.height >= containerHeight) {
            newY = containerHeight - svg.height;
            newVy = -newVy * BOUNCE;
            newVx = newVx * FRICTION;
            newRotationSpeed = svg.rotationSpeed * 0.8;
            if (Math.abs(newVy) < STOP_THRESHOLD && Math.abs(newVx) < STOP_THRESHOLD) {
              newVy = 0;
              newVx = 0;
              newRotation = svg.rotation;
              newRotationSpeed = 0;
              isStopped = true;
            } else {
              newRotation = svg.rotation + newRotationSpeed * 0.5;
            }
          }

          // 좌우 벽 충돌
          if (newX <= 0 || newX + svg.width >= containerWidth) {
            newVx = -newVx * BOUNCE;
            newX = Math.max(0, Math.min(newX, containerWidth - svg.width));
          }

          // 화면 아래로 완전히 나가면 위에서 새로 떨어뜨림
          if (newY > containerHeight + 100) {
            return {
              ...svg,
              x: Math.random() * Math.max(1, containerWidth - 200) + 100,
              y: -100 - Math.random() * 200,
              vx: (Math.random() - 0.5) * 2,
              vy: Math.random() * 2 + 1,
              rotation: Math.random() * 360,
              rotationSpeed: (Math.random() - 0.5) * 10,
              isStopped: false,
            };
          }

          return {
            ...svg,
            x: newX,
            y: newY,
            vx: newVx,
            vy: newVy,
            rotation: newRotation,
            rotationSpeed: newRotationSpeed,
            isStopped,
          };
        })
      );

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  // 드래그 핸들러
  const handleMouseDown = (e: React.MouseEvent, svgId: string) => {
    e.preventDefault();
    if (!containerRef.current) return;

    const svg = fallingSVGs.find((s) => s.id === svgId);
    if (!svg) return;

    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    dragRef.current = {
      svgId,
      offsetX: mouseX - svg.x,
      offsetY: mouseY - svg.y,
    };

    setFallingSVGs((prev) =>
      prev.map((s) =>
        s.id === svgId ? { ...s, isDragging: true, vx: 0, vy: 0, isStopped: false } : s
      )
    );
  };

  // 전역 마우스 이벤트로 드래그 처리
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!dragRef.current || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      setFallingSVGs((prev) =>
        prev.map((svg) =>
          svg.id === dragRef.current?.svgId
            ? {
                ...svg,
                x: mouseX - dragRef.current.offsetX,
                y: mouseY - dragRef.current.offsetY,
                vx: 0,
                vy: 0,
              }
            : svg
        )
      );
    };

    const handleUp = () => {
      if (!dragRef.current) return;
      const svgId = dragRef.current.svgId;
      setFallingSVGs((prev) =>
        prev.map((s) =>
          s.id === svgId
            ? {
                ...s,
                isDragging: false,
                vx: 0,
                vy: 0,
              }
            : s
        )
      );
      dragRef.current = null;
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleUp);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleUp);
    };
  }, []);

  return (
    <div
      className="flex flex-col bg-white overflow-hidden relative"
      style={{ height: "calc(100vh - 56px)" }}
    >
      <div 
        className="w-full pt-40 pb-20 px-2 flex-1 relative z-20 overflow-hidden"
        style={{ pointerEvents: "none" }}
      >
        <div 
          className="layout-grid info-grid auto-rows-min text-[10pt]"
          style={{ pointerEvents: "auto" }}
        >
          {/* 1행 2열: "바카다시란" */}
          <div className="flex flex-col items-left gap-4 sm:col-start-2 sm:row-start-1">
            <h2 className="text-[10pt] font-semibold text-left">
              바카다시란
            </h2>
          </div>

          {/* 1행 3열: 소개 텍스트 */}
          <div className="text-[10pt] text-left leading-relaxed sm:col-start-3 sm:col-span-1 sm:row-start-1">
            bakadashi는 그래픽 토론장입니다. 모든 그래픽은 바카와 다시의 어리석은 대화를 바탕으로 제작됩니다. 이곳에서 우리는 시각적 언어를 통해 아이디어를 탐구하고 실험합니다.
          </div>

          {/* 2행 2열: "바카다시의 규칙" */}
          <div className="flex flex-col items-left gap-4 sm:col-start-2 sm:row-start-2">
            <h2 className="text-[10pt] font-semibold text-left">
              바카다시의 규칙
            </h2>
          </div>

          {/* 2행 3열: 규칙 리스트 */}
          <div className="text-[10pt] text-left sm:col-start-3 sm:col-span-1 sm:row-start-2">
            <ol className="list-decimal list-inside space-y-2 leading-relaxed">
              <li>리스트업 된 콘텐츠에 기반하여 프로젝트를 기획합니다.</li>
              <li>모든 작업은 바카와 다시의 대화에서 시작됩니다.</li>
              <li>그래픽 디자인은 시각적 커뮤니케이션의 도구입니다.</li>
              <li>실험과 실패를 통해 새로운 가능성을 탐구합니다.</li>
            </ol>
          </div>
        </div>
      </div>

      {/* 떨어지는 SVG 애니메이션 */}
      <div
        ref={containerRef}
        className="relative w-full h-screen overflow-hidden"
        style={{ position: "fixed", top: 0, left: 0, zIndex: 30, pointerEvents: "none" }}
      >
        {fallingSVGs.map((svg) => (
          <div
            key={svg.id}
            style={{
              position: "absolute",
              left: `${svg.x}px`,
              top: `${svg.y}px`,
              transform: `rotate(${svg.rotation}deg)`,
              transformOrigin: "center center",
              width: `${svg.width}px`,
              height: `${svg.height}px`,
              cursor: svg.isDragging ? "grabbing" : "grab",
              pointerEvents: "auto",
              zIndex: svg.isDragging ? 50 : 30,
              // 최소한 화면을 아예 벗어나지 않게 보정 (방어적)
              display:
                !svg.isActive ||
                svg.x + svg.width < 0 ||
                svg.x > (containerRef.current?.clientWidth || 99999) ||
                svg.y + svg.height < 0 ||
                svg.y > (containerRef.current?.clientHeight || 99999)
                  ? "none"
                  : undefined,
              // 검은 테두리 추가 (SVG 위에 Outline)
              boxShadow: "0 0 0 2px black",
              borderRadius: "8px",
              background: "white", // 투명 SVG 대비용
            }}
            onMouseDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleMouseDown(e, svg.id);
            }}
          >
            <Image
              src={svg.src}
              alt=""
              width={svg.width}
              height={svg.height}
              className="w-full h-full object-contain select-none"
              style={{ pointerEvents: "none" }}
              draggable={false}
              unoptimized
            />
          </div>
        ))}
      </div>
    </div>
  );
}
