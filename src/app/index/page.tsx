// app/page.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import MuxPlayer from "@mux/mux-player-react";
import { projects, type Project } from "../../data/projects";
import { useScrollContext } from "../../components/ScrollIndicator/ScrollContext";

export default function Home() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const activeItem = projects.find((it) => it.slug === activeSlug) ?? null;
  const [imageAspectRatios, setImageAspectRatios] = useState<
    Record<string, number>
  >({});
  const [videoAspectRatios, setVideoAspectRatios] = useState<
    Record<string, number>
  >({});
  const modalScrollRef = useRef<HTMLDivElement>(null);
  const { setElement } = useScrollContext();

  // ESC로 닫기 + 모달 열렸을 때 스크롤 잠금
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveSlug(null);
    };
    document.addEventListener("keydown", onKeyDown);

    if (activeItem) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
        document.removeEventListener("keydown", onKeyDown);
      };
    }

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeItem]);

  useEffect(() => {
    const el = modalScrollRef.current;
    if (activeItem && el) {
      setElement(el);
      return () => setElement(null);
    }
    setElement(null);
    return () => {
      setElement(null);
    };
  }, [activeItem, setElement]);

  return (
    <>
      {/* Grid (그리드 컨테이너는 유지!) */}
      <div className="layout-grid project-grid pb-20 px-2 text-xs text-black justify-items-start">
        {projects.map((project) => {
          const isActive = activeItem?.slug === project.slug;
          const isModalOpen = Boolean(activeItem);

          return (
            <button
              key={project.slug}
              onClick={() => setActiveSlug(project.slug)}
              className="cursor-pointer flex w-full flex-col items-start gap-y-3 group outline-none"
            >
              <div
                className={`
                  relative w-[clamp(80px,10vw,100px)] h-[clamp(80px,10vw,100px)] overflow-hidden bg-neutral-900 
                  transition-transform duration-200 ease-out will-change-transform
                  ${!isModalOpen ? "scale-100" : isActive ? "scale-30 " : "scale-30 opacity-60"}
                `}
              >
                <Image
                  src={project.thumbnail}
                  alt={`${project.title} 썸네일`}
                  fill
                  sizes="(min-width: 1024px) 20vw, 40vw"
                  className="object-cover transition-transform duration-200 ease-out group-hover:scale-[1.05]"
                  priority={project.slug === "KDH"}
                />
              </div>
              <div className="space-y-1 text-left">
                <p className="text-sm font-medium text-black">{project.title}</p>
                <p className="text-[8px] text-neutral-600">{project.year}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} 상세 보기 (클릭하면 닫힘)`}
          className="
            fixed inset-0 z-50 flex items-start justify-center
            bg-white/80 backdrop-blur-[5px]
            cursor-zoom-out
            overflow-auto scrollbar-hide
            px-4 py-60
          "
          ref={modalScrollRef}
          onClick={() => setActiveSlug(null)}
        >
          <div
            className="
              w-full max-w-screen-lg
              flex flex-col gap-[clamp(24px,4vw,56px)]
              text-left
              text-black
            "
            onClick={(event) => event.stopPropagation()}
          >
            {/* 텍스트 */}
            <div className="w-full max-w-3xl mx-auto p-6 space-y-[clamp(12px,2.8vw,24px)]">
              <div className="flex flex-wrap items-center gap-3 text-black">
                <h2 className="text-lg font-semibold">{activeItem.title}</h2>
                <span className="text-xs px-2 py-1 border border-black/30">
                  {activeItem.year}
                </span>
              </div>
              <p className="text-sm leading-relaxed whitespace-pre-line">
                {activeItem.description}
              </p>
              <p className="text-[11px] text-neutral-600">
                (화면을 클릭하면 닫힙니다 · ESC 가능)
              </p>
            </div>

            {/* 이미지 및 영상: 자동 비율 + 세로 스크롤 */}
            <div className="space-y-8 w-full max-w-6xl self-center px-4 md:px-8">
              {activeItem.media.map((item, idx) => {
                if (item.type === "image") {
                  const mediaKey = `${activeItem.slug}-image-${idx}`;
                  const aspectRatio = imageAspectRatios[mediaKey] ?? 1;

                  return (
                    <div
                      key={idx}
                      className="relative w-full max-w-4xl mx-auto overflow-hidden"
                      style={{ aspectRatio }}
                    >
                      <Image
                        src={item.src}
                        alt={`${activeItem.title} - 이미지 ${idx + 1}`}
                        fill
                        sizes="100vw"
                        className="object-contain"
                        priority={idx === 0}
                        unoptimized
                        onLoadingComplete={(img) => {
                          const ratio = img.naturalWidth / img.naturalHeight;
                          if (!ratio) return;
                          setImageAspectRatios((prev) => ({
                            ...prev,
                            [mediaKey]: ratio,
                          }));
                        }}
                      />
                    </div>
                  );
                } else if (item.type === "video") {
                  return (
                    <div
                      key={idx}
                      className="relative w-full max-w-4xl mx-auto overflow-hidden"
                      style={{
                        aspectRatio:
                          videoAspectRatios[`${activeItem.slug}-video-${idx}`] ??
                          16 / 9,
                      }}
                    >
                      <MuxPlayer
                        playbackId={item.muxPlaybackId}
                        streamType="on-demand"
                        autoPlay
                        muted
                        playsInline
                        metadata={{
                          video_title: `${activeItem.title} - 비디오 ${idx + 1}`,
                        }}
                        className="absolute inset-0 h-full w-full"
                        onLoadedData={(event) => {
                          const target = event.currentTarget as HTMLVideoElement;
                          const { videoWidth, videoHeight } = target;
                          if (!videoWidth || !videoHeight) return;
                          const ratio = videoWidth / videoHeight;
                          setVideoAspectRatios((prev) => ({
                            ...prev,
                            [`${activeItem.slug}-video-${idx}`]: ratio,
                          }));
                        }}
                      />
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}