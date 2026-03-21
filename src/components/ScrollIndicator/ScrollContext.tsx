"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";

type ScrollContextValue = {
  element: HTMLElement | null;
  setElement: (element: HTMLElement | null) => void;
};

const ScrollContext = createContext<ScrollContextValue | null>(null);

export function ScrollProvider({ children }: PropsWithChildren) {
  const [element, setElement] = useState<HTMLElement | null>(null);

  const value = useMemo(
    () => ({
      element,
      setElement,
    }),
    [element],
  );

  return (
    <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>
  );
}

export function useScrollContext() {
  const context = useContext(ScrollContext);
  if (!context) {
    throw new Error("useScrollContext must be used within a ScrollProvider");
  }
  return context;
}

