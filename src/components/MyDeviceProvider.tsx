"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { type Lang } from "@/lib/i18n";
import { FALLBACK_RELEASE, type ReleaseInfo } from "@/lib/github";
import { FALLBACK_SAWERIA, type SaweriaSummary } from "@/lib/saweria";

export type { ReleaseInfo, SaweriaSummary };

type Theme = "dark" | "light";

interface MyDeviceContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: Theme;
  toggleTheme: () => void;
  release: ReleaseInfo;
  saweria: SaweriaSummary;
  setScrollLocked: (locked: boolean) => void;
  scrollToSection: (href: string) => void;
}

const MyDeviceContext = createContext<MyDeviceContextValue | null>(null);

export function MyDeviceProvider({
  children,
  initialRelease = FALLBACK_RELEASE,
  initialSaweria = FALLBACK_SAWERIA,
}: {
  children: React.ReactNode;
  initialRelease?: ReleaseInfo;
  initialSaweria?: SaweriaSummary;
}) {
  const [lang, setLangState] = useState<Lang>("id");
  const [theme, setTheme] = useState<Theme>("light");
  const [release] = useState<ReleaseInfo>(initialRelease);
  const [saweria] = useState<SaweriaSummary>(initialSaweria);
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

  const scrollToSection = useCallback((href: string) => {
    if (href === "#top") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 0.85 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      window.history.replaceState(null, "", "#top");
      return;
    }

    const target = document.querySelector(href);
    if (!(target instanceof HTMLElement)) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72, duration: 0.85 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.history.replaceState(null, "", href);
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
      value={{
        lang,
        setLang,
        theme,
        toggleTheme,
        release,
        saweria,
        setScrollLocked,
        scrollToSection,
      }}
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
