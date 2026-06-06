"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const STORAGE_KEY = "cursor-fx-enabled";

function isPointerDevice() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(pointer: fine)").matches &&
    window.matchMedia("(hover: hover)").matches
  );
}

interface CursorContextValue {
  cursorFx: boolean;
  isSupported: boolean;
  toggleCursorFx: () => void;
  setCursorFx: (enabled: boolean) => void;
}

const CursorContext = createContext<CursorContextValue | null>(null);

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [cursorFx, setCursorFxState] = useState(true);
  const [isSupported, setIsSupported] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setIsSupported(isPointerDevice());
    const stored = localStorage.getItem(STORAGE_KEY);
    setCursorFxState(stored === null ? true : stored === "true");
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem(STORAGE_KEY, String(cursorFx));
  }, [cursorFx, mounted]);

  const setCursorFx = useCallback((enabled: boolean) => {
    setCursorFxState(enabled);
  }, []);

  const toggleCursorFx = useCallback(() => {
    setCursorFxState((v) => !v);
  }, []);

  return (
    <CursorContext.Provider
      value={{ cursorFx, isSupported, toggleCursorFx, setCursorFx }}
    >
      {children}
    </CursorContext.Provider>
  );
}

export function useCursorFx() {
  const ctx = useContext(CursorContext);
  if (!ctx) throw new Error("useCursorFx must be used within CursorProvider");
  return ctx;
}
