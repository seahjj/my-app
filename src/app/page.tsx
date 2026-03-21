"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import dynamic from "next/dynamic";

// 동적 import로 home 페이지 로드
const HomeContent = dynamic(() => import("./(home)/HomeContent"), {
  ssr: false,
});

function HomePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [shouldShowHome, setShouldShowHome] = useState(false);

  useEffect(() => {
    // 쿼리 파라미터로 이미 preload를 거쳤는지 확인
    const fromPreload = searchParams.get("fromPreload");
    
    if (fromPreload) {
      // preload를 거쳤다면 home 콘텐츠 표시
      setShouldShowHome(true);
    } else {
      // preload를 거치지 않았다면 preload로 리다이렉트
      router.push("/preload");
    }
  }, [router, searchParams]);

  if (shouldShowHome) {
    return <HomeContent />;
  }

  return null;
}

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <HomePageContent />
    </Suspense>
  );
}


