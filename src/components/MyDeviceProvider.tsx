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
  stars: number | null;
  totalDownloads: number | null;
  loadingStats: boolean;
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
  stars: null,
  totalDownloads: null,
  loadingStats: true,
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
    let cancelled = false;

    async function fetchGitHubStats() {
      try {
        const [repoRes, releasesRes] = await Promise.all([
          fetch("https://api.github.com/repos/mosyahi/mydevice"),
          fetch("https://api.github.com/repos/mosyahi/mydevice/releases?per_page=30"),
        ]);

        const repoData = repoRes.ok ? await repoRes.json() : null;
        const releasesData = releasesRes.ok ? await releasesRes.json() : null;

        if (cancelled) return;

        const stars =
          typeof repoData?.stargazers_count === "number" ? repoData.stargazers_count : null;

        let totalDownloads: number | null = null;
        let version = DEFAULT_RELEASE.version;
        let downloadUrl = DEFAULT_RELEASE.downloadUrl;
        let releasePageUrl = DEFAULT_RELEASE.releasePageUrl;
        let sizeLabel = DEFAULT_RELEASE.sizeLabel;

        if (Array.isArray(releasesData) && releasesData.length > 0) {
          totalDownloads = releasesData.reduce(
            (sum: number, rel: { assets?: { download_count?: number }[] }) => {
              const assets = Array.isArray(rel.assets) ? rel.assets : [];
              return (
                sum +
                assets.reduce(
                  (aSum: number, asset: { download_count?: number }) =>
                    aSum + (typeof asset.download_count === "number" ? asset.download_count : 0),
                  0
                )
              );
            },
            0
          );

          const latest = releasesData[0];
          if (latest?.tag_name) version = latest.tag_name;
          if (latest?.html_url) releasePageUrl = latest.html_url;

          const latestAssets = Array.isArray(latest?.assets) ? latest.assets : [];
          const exeAsset = latestAssets.find(
            (a: { name?: string; browser_download_url?: string; size?: number }) =>
              typeof a.name === "string" && a.name.toLowerCase().endsWith(".exe")
          );

          if (exeAsset?.browser_download_url) {
            downloadUrl = exeAsset.browser_download_url;
          } else if (latest?.html_url) {
            downloadUrl = latest.html_url;
          }

          if (exeAsset?.size) {
            sizeLabel = `${(exeAsset.size / (1024 * 1024)).toFixed(1)} MB`;
          }
        }

        setRelease({
          version,
          downloadUrl,
          releasePageUrl,
          sizeLabel,
          stars,
          totalDownloads,
          loadingStats: false,
        });
      } catch {
        if (!cancelled) {
          setRelease((prev) => ({ ...prev, loadingStats: false }));
        }
      }
    }

    fetchGitHubStats();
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
