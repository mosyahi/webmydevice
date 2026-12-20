"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Cpu,
  Download,
  Github,
  Maximize2,
  ShieldCheck,
  Star,
  Terminal,
  X,
} from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";

export function HeroDownload() {
  const { lang, release } = useMyDevice();
  const copy = MYDEVICE_COPY[lang].hero;
  const [zoomed, setZoomed] = useState(false);

  const starsValue = release.loadingStats
    ? copy.githubStats.loading
    : release.stars !== null
      ? release.stars.toLocaleString()
      : "—";

  const downloadsValue = release.loadingStats
    ? copy.githubStats.loading
    : release.totalDownloads !== null
      ? release.totalDownloads.toLocaleString()
      : "—";

  return (
    <section id="top" className="relative z-10 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Editorial Split Copy */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="acrylic-card inline-flex items-center gap-2 rounded-lg px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)]"
          >
            <Terminal className="h-3.5 w-3.5 text-orange-400" />
            <span>{copy.badge}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl xl:text-6xl"
          >
            {copy.titleLine1}{" "}
            <span className="block bg-gradient-to-r from-orange-400 via-amber-300 to-sky-400 bg-clip-text text-transparent">
              {copy.titleAccent}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:text-lg"
          >
            {copy.subtitle}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
          >
            <a
              href={release.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:shadow-orange-500/40"
            >
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              <span>
                {copy.ctaDownload} {release.version}
              </span>
              <span className="rounded-md bg-black/20 px-2 py-0.5 font-mono text-[11px]">
                {release.sizeLabel}
              </span>
            </a>

            <a
              href="https://github.com/mosyahi/mydevice"
              target="_blank"
              rel="noopener noreferrer"
              className="acrylic-card inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-sky-400/50"
            >
              <Github className="h-4 w-4" />
              {copy.ctaGithub}
            </a>
          </motion.div>

          <p className="mt-3.5 font-mono text-[11px] text-[var(--text-muted)]">{copy.ctaNote}</p>

          {/* Sleek Live GitHub & Trust Stats Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            <a
              href="https://github.com/mosyahi/mydevice"
              target="_blank"
              rel="noopener noreferrer"
              className="acrylic-card rounded-xl p-3.5 transition hover:border-amber-400/45"
            >
              <div className="flex items-center gap-1.5 font-display text-xl font-bold text-amber-400">
                <Star className="h-4 w-4 fill-amber-400" />
                <span>{starsValue}</span>
              </div>
              <div className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                {copy.githubStats.starsLabel}
              </div>
            </a>

            <a
              href={release.releasePageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="acrylic-card rounded-xl p-3.5 transition hover:border-sky-400/45"
            >
              <div className="flex items-center gap-1.5 font-display text-xl font-bold text-sky-400">
                <Download className="h-4 w-4" />
                <span>{downloadsValue}</span>
              </div>
              <div className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                {copy.githubStats.downloadsLabel}
              </div>
            </a>

            <div className="acrylic-card rounded-xl p-3.5">
              <div className="font-display text-xl font-bold text-[var(--text-primary)]">MIT</div>
              <div className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                {copy.githubStats.licenseLabel}
              </div>
            </div>

            <div className="acrylic-card rounded-xl p-3.5">
              <div className="font-display text-xl font-bold text-orange-400">0%</div>
              <div className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                {copy.githubStats.telemetryLabel}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Layered Windows 11 Acrylic Window Frame */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="relative lg:col-span-6"
        >
          {/* Floating Acrylic telemetry chip — top left */}
          <div className="acrylic-panel absolute -top-4 left-4 z-20 hidden items-center gap-2 rounded-xl px-3.5 py-2 text-xs shadow-xl sm:flex">
            <Cpu className="h-4 w-4 text-orange-400" />
            <span className="font-mono font-medium">{copy.floatingCpu}</span>
          </div>

          {/* Floating Acrylic engine chip — bottom right */}
          <div className="acrylic-panel absolute -bottom-4 right-4 z-20 hidden items-center gap-2 rounded-xl px-3.5 py-2 text-xs shadow-xl sm:flex">
            <ShieldCheck className="h-4 w-4 text-sky-400" />
            <span className="font-mono font-medium">{copy.floatingEngine}</span>
          </div>

          {/* Windows 11 Fluent Window */}
          <div className="acrylic-panel overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-black/20 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <img src="/logo.png" alt="" className="h-4 w-4 rounded object-contain" />
                <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                  MyDevice {release.version} — System Overview
                </span>
              </div>
              {/* Windows 11 style window controls */}
              <div className="hidden items-center gap-3 text-[11px] text-[var(--text-muted)] sm:flex">
                <span>—</span>
                <span>□</span>
                <span>×</span>
              </div>
            </div>

            <div className="group relative p-2">
              <img
                src="/screenshots/dashboard.png"
                alt="MyDevice Windows 11 System Overview"
                onClick={() => setZoomed(true)}
                className="w-full cursor-zoom-in rounded-xl border border-white/10 object-cover transition duration-300 group-hover:brightness-105"
              />
              <button
                type="button"
                onClick={() => setZoomed(true)}
                className="acrylic-panel absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-primary)] opacity-90 transition hover:opacity-100"
              >
                <Maximize2 className="h-3.5 w-3.5 text-orange-400" />
                Zoom
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setZoomed(false)}
              className="absolute top-5 right-5 rounded-lg bg-white/10 p-2.5 text-white hover:bg-white/20"
              aria-label="Close zoom"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src="/screenshots/dashboard.png"
              alt="MyDevice Dashboard Zoom"
              className="max-h-[90vh] max-w-[95vw] rounded-xl border border-white/15 shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
