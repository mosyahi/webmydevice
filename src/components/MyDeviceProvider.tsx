"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { type Lang } from "@/lib/i18n";
import { FALLBACK_RELEASE, type ReleaseInfo } from "@/lib/github";

export type { ReleaseInfo };

type Theme = "dark" | "light";

interface MyDeviceContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: Theme;
  toggleTheme: () => void;
  release: ReleaseInfo;
  setScrollLocked: (locked: boolean) => void;
}

const MyDeviceContext = createContext<MyDeviceContextValue | null>(null);

export function MyDeviceProvider({
  children,
  initialRelease = FALLBACK_RELEASE,
}: {
  children: React.ReactNode;
  initialRelease?: ReleaseInfo;
}) {
  const [lang, setLangState] = useState<Lang>("id");
  const [theme, setTheme] = useState<Theme>("light");
  const [release] = useState<ReleaseInfo>(initialRelease);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const savedLang = localStorage.getItem("mydevice_web_lang") as Lang | null;
    if (savedLang === "id" || savedLang === "en") {
      setLangState(savedLang);
      document.documentElement.lang = savedLang;
    }
    const savedTheme = localStorage.getItem("mydevice_saweria_theme") as Theme | null;
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    } else {
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  const setScrollLocked = useCallback((locked: boolean) => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (locked) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    localStorage.setItem("mydevice_web_lang", next);
    document.documentElement.lang = next;
  };

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("mydevice_saweria_theme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <MyDeviceContext.Provider
      value={{ lang, setLang, theme, toggleTheme, release, setScrollLocked }}
    >
      {children}
    </MyDeviceContext.Provider>
  );
}

export function useMyDevice() {
  const ctx = useContext(MyDeviceContext);
  if (!ctx) throw new Error("useMyDevice must be used inside MyDeviceProvider");
  return ctx;
}
