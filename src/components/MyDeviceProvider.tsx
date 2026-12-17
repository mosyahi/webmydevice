"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Lenis from "lenis";
import { type Lang } from "@/lib/i18n";

type Theme = "dark" | "light";

export interface ReleaseInfo {
  version: string;
  downloadUrl: string;
  releasePageUrl: string;
  sizeLabel: string;
}

interface MyDeviceContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: Theme;
  toggleTheme: () => void;
  release: ReleaseInfo;
}

const DEFAULT_RELEASE: ReleaseInfo = {
  version: "v3.0.1",
  downloadUrl: "https://github.com/mosyahi/mydevice/releases/latest",
  releasePageUrl: "https://github.com/mosyahi/mydevice/releases",
  sizeLabel: "~3.7 MB",
};

const MyDeviceContext = createContext<MyDeviceContextValue | null>(null);

export function MyDeviceProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");
  const [theme, setTheme] = useState<Theme>("dark");
  const [release, setRelease] = useState<ReleaseInfo>(DEFAULT_RELEASE);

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
    // Live fetch latest release metadata from GitHub Releases API (graceful fallback)
    fetch("https://api.github.com/repos/mosyahi/mydevice/releases/latest")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || !data.tag_name) return;
        const assets = Array.isArray(data.assets) ? data.assets : [];
        const exeAsset = assets.find(
          (a: { name?: string; browser_download_url?: string; size?: number }) =>
            typeof a.name === "string" && a.name.toLowerCase().endsWith(".exe")
        );
        const sizeMb = exeAsset?.size
          ? `${(exeAsset.size / (1024 * 1024)).toFixed(1)} MB`
          : "~3.7 MB";

        setRelease({
          version: data.tag_name,
          downloadUrl: exeAsset?.browser_download_url || data.html_url || DEFAULT_RELEASE.downloadUrl,
          releasePageUrl: data.html_url || DEFAULT_RELEASE.releasePageUrl,
          sizeLabel: sizeMb,
        });
      })
      .catch(() => {
        // Keep default fallback silently
      });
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
