"use client";

import { usePathname } from "next/navigation";
import GNB from "../components/GNB";
import ScrollIndicator from "../components/ScrollIndicator";
import { ScrollProvider } from "../components/ScrollIndicator/ScrollContext";

type Props = {
  children: React.ReactNode;
};

export default function ClientLayout({ children }: Props) {
  const pathname = usePathname();
  const showGNB = pathname !== "/"; // 홈('/')에서는 GNB 숨김

  return (
    <ScrollProvider>
      <ScrollIndicator offset={showGNB ? 56 : 0} />
      {showGNB && <GNB />}
      {children}
    </ScrollProvider>
  );
}


