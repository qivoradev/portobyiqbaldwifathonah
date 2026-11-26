"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface CursorContextValue {
  active: boolean;
  label: string;
  enterProjectCard: (label?: string) => void;
  leaveProjectCard: () => void;
}

const CursorContext = createContext<CursorContextValue>({
  active: false,
  label: "",
  enterProjectCard: () => {},
  leaveProjectCard: () => {},
});

export function useCustomCursor() {
  return useContext(CursorContext);
}

export function CursorProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState("");

  const enterProjectCard = useCallback((customLabel = "") => {
    setLabel(customLabel);
    setActive(true);
  }, []);

  const leaveProjectCard = useCallback(() => {
    setActive(false);
    setLabel("");
  }, []);

  return (
    <CursorContext.Provider
      value={{ active, label, enterProjectCard, leaveProjectCard }}
    >
      {children}
    </CursorContext.Provider>
  );
}
