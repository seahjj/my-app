"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function PreloadPage() {
  const router = useRouter();
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // 1.5초 후 fade out 시작
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, 1500);

    // 1.8초 후 home 페이지로 리다이렉트 (fade out 애니메이션 시간 포함)
    const redirectTimer = setTimeout(() => {
      router.push("/?fromPreload=true");
    }, 1800);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(redirectTimer);
    };
  }, [router]);

  return (
    <div 
      className={`fixed inset-0 z-50 bg-white flex items-center justify-center transition-opacity duration-250 ${
        isFading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative w-full h-full flex items-center justify-center">
        <Image
          src="/assets/pre.gif"
          alt="Loading"
          width={600}
          height={500}
          className={`w-auto h-auto max-w-[400px] max-h-[400px] object-contain transition-opacity duration-300 ${
            isFading ? "opacity-0" : "opacity-100"
          }`}
          unoptimized
          priority
        />
      </div>
    </div>
  );
}

