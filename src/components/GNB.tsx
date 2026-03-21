import Link from "next/link";

export default function GNB() { 
  return (
    <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-neutral-200 h-[56px]">
      <nav className="h-full layout-grid layout-grid--nav items-center justify-items-start px-2">
        <Link href="/preload" className="text-xs font-semibold text-left">HOME</Link>
        <Link href="/index" className="text-xs font-semibold hover:underline text-left">INDEX</Link>
        <Link href="/info" className="text-xs font-semibold hover:underline text-left">INFO</Link>
        <Link href="/talk" className="text-xs font-semibold hover:underline text-left max-[800px]:hidden">TALK</Link>
      </nav>
    </header>
  );
}