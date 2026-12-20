"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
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
  const [theme, setTheme] = useState<Theme>("dark");
  const [release, setRelease] = useState<ReleaseInfo>(initialRelease);

  useEffect(() => {
    const savedLang = localStorage.getItem("mydevice_web_lang") as Lang | null;
    if (savedLang === "id" || savedLang === "en") setLangState(savedLang);
    const savedTheme = localStorage.getItem("mydevice_web_theme") as Theme | null;
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    // Refresh via same-origin cached API route (avoids mobile CGNAT GitHub rate limits)
    fetch("/api/github-stats")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: ReleaseInfo | null) => {
        if (cancelled || !data) return;
        setRelease({
          ...data,
          stars: typeof data.stars === "number" ? data.stars : FALLBACK_RELEASE.stars,
          totalDownloads:
            typeof data.totalDownloads === "number"
              ? data.totalDownloads
              : FALLBACK_RELEASE.totalDownloads,
          loadingStats: false,
        });
      })
      .catch(() => {
        // Keep initial SSR / verified fallback silently
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    localStorage.setItem("mydevice_web_lang", next);
    document.documentElement.lang = next;
  };

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("mydevice_web_theme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <MyDeviceContext.Provider value={{ lang, setLang, theme, toggleTheme, release }}>
      {children}
    </MyDeviceContext.Provider>
  );
}

export function useMyDevice() {
  const ctx = useContext(MyDeviceContext);
  if (!ctx) throw new Error("useMyDevice must be used inside MyDeviceProvider");
  return ctx;
}
