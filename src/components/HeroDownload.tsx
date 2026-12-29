"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Download,
  Github,
  Maximize2,
  ShieldCheck,
  Star,
  Terminal,
} from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";
import { ImageLightbox } from "./ImageLightbox";

export function HeroDownload() {
  const { lang, release } = useMyDevice();
  const copy = MYDEVICE_COPY[lang].hero;
  const ticker = MYDEVICE_COPY[lang].ticker;
  const [zoomed, setZoomed] = useState(false);

  const starsValue = release.loadingStats
    ? copy.githubStats.loading
    : release.stars !== null
      ? release.stars.toLocaleString("en-US")
      : "—";

  const downloadsValue = release.loadingStats
    ? copy.githubStats.loading
    : release.totalDownloads !== null
      ? release.totalDownloads.toLocaleString("en-US")
      : "—";

  return (
    <>
      <section id="top" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Playful Saweria Headline & Live Stats */}
          <div className="lg:col-span-6">
            <div className="neo-sticker inline-flex items-center gap-2 rounded-full bg-[#82e4d8] px-3.5 py-1.5 font-mono text-xs font-extrabold text-[#18181b]">
              <Terminal aria-hidden="true" className="h-3.5 w-3.5" />
              <span>{copy.badge}</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
              {copy.titleLine1}{" "}
              <span className="neo-sticker mt-2 inline-block -rotate-1 rounded-xl bg-[#faae2b] px-3 py-1 text-[#18181b]">
                {copy.titleAccent}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base lg:text-lg">
              {copy.subtitle}
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={release.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn group inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#faae2b] px-5 py-3.5 text-sm font-extrabold text-[#18181b]"
              >
                <Download aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                <span>
                  {copy.ctaDownload} {release.version}
                </span>
                <span className="rounded-md border-2 border-[#18181b] bg-white px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#18181b]">
                  {release.sizeLabel}
                </span>
              </a>

              <a
                href="https://github.com/mosyahi/mydevice"
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn-surface inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-extrabold"
              >
                <Github aria-hidden="true" className="h-4 w-4" />
                {copy.ctaGithub}
              </a>
            </div>

            <p className="mt-3.5 font-mono text-[11px] font-bold text-[var(--muted)]">
              {copy.ctaNote}
            </p>

            {/* 4 Tilted-Hover Saweria Stat Stickers */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <motion.a
                whileHover={{ rotate: -1.5, scale: 1.03 }}
                href="https://github.com/mosyahi/mydevice"
                target="_blank"
                rel="noopener noreferrer"
                className="neo-sticker rounded-xl bg-[#fef08a] p-3 text-[#18181b]"
              >
                <div className="flex items-center gap-1 font-display text-xl font-black leading-none">
                  <Star aria-hidden="true" className="h-4 w-4 fill-[#18181b]" />
                  <span>{starsValue}</span>
                </div>
                <div className="mt-1.5 font-mono text-[10px] font-bold opacity-85">
                  {copy.githubStats.starsLabel}
                </div>
              </motion.a>

              <motion.a
                whileHover={{ rotate: 1.5, scale: 1.03 }}
                href={release.releasePageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-sticker rounded-xl bg-[#a5f3fc] p-3 text-[#18181b]"
              >
                <div className="flex items-center gap-1 font-display text-xl font-black leading-none">
                  <Download aria-hidden="true" className="h-4 w-4" />
                  <span>{downloadsValue}</span>
                </div>
                <div className="mt-1.5 font-mono text-[10px] font-bold opacity-85">
                  {copy.githubStats.downloadsLabel}
                </div>
              </motion.a>

              <motion.div
                whileHover={{ rotate: -1.5, scale: 1.03 }}
                className="neo-sticker rounded-xl bg-[#bbf7d0] p-3 text-[#18181b]"
              >
                <div className="font-display text-xl font-black leading-none">MIT</div>
                <div className="mt-1.5 font-mono text-[10px] font-bold opacity-85">
                  {copy.githubStats.licenseLabel}
                </div>
              </motion.div>

              <motion.div
                whileHover={{ rotate: 1.5, scale: 1.03 }}
                className="neo-sticker rounded-xl bg-[#fed7aa] p-3 text-[#18181b]"
              >
                <div className="font-display text-xl font-black leading-none">0%</div>
                <div className="mt-1.5 font-mono text-[10px] font-bold opacity-85">
                  {copy.githubStats.telemetryLabel}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Neo-Brutalist Framed Windows 11 Window */}
          <div className="relative lg:col-span-6">
            {/* Floating Sticker Chip — top left */}
            <div className="neo-sticker absolute -top-4 left-3 z-20 hidden items-center gap-2 rounded-xl bg-[#bbf7d0] px-3 py-1.5 text-xs font-extrabold text-[#18181b] sm:flex">
              <Cpu aria-hidden="true" className="h-4 w-4" />
              <span className="font-mono">{copy.floatingCpu}</span>
            </div>

            {/* Floating Sticker Chip — bottom right */}
            <div className="neo-sticker absolute -bottom-4 right-3 z-20 hidden items-center gap-2 rounded-xl bg-[#ddd6fe] px-3 py-1.5 text-xs font-extrabold text-[#18181b] sm:flex">
              <ShieldCheck aria-hidden="true" className="h-4 w-4" />
              <span className="font-mono">{copy.floatingEngine}</span>
            </div>

            {/* Framed Windows 11 Screenshot Card */}
            <div className="neo-card-lg rounded-2xl">
              <div className="flex items-center justify-between rounded-t-[14px] border-b-2 border-[#18181b] bg-[#fff4d6] px-4 py-2.5 text-[#18181b]">
                <div className="flex items-center gap-2">
                  <img
                    src="/logo.png"
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4 rounded object-contain"
                  />
                  <span className="font-mono text-[11px] font-extrabold">
                    MyDevice {release.version} — System Overview
                  </span>
                </div>
                <div aria-hidden="true" className="hidden items-center gap-2.5 font-mono text-xs font-black sm:flex">
                  <span>—</span>
                  <span>□</span>
                  <span>×</span>
                </div>
              </div>

              <div className="relative rounded-b-[14px] bg-[var(--bg-subtle)] p-2.5">
                <button
                  type="button"
                  onClick={() => setZoomed(true)}
                  aria-label="Zoom MyDevice Dashboard"
                  className="relative z-10 block w-full rounded-xl border-2 border-[#18181b] bg-white"
                >
                  <img
                    src="/screenshots/dashboard.png"
                    alt="MyDevice Windows 11 System Overview"
                    width={1919}
                    height={1079}
                    fetchPriority="high"
                    decoding="sync"
                    className="block h-auto w-full cursor-zoom-in rounded-[10px]"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomed(true)}
                  className="neo-btn absolute right-5 bottom-5 z-20 inline-flex items-center gap-1.5 rounded-lg bg-[#faae2b] px-3 py-1.5 font-mono text-[11px] font-extrabold text-[#18181b]"
                >
                  <Maximize2 aria-hidden="true" className="h-3.5 w-3.5" />
                  Zoom
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Playful Saweria Neo-Brutalist Moving Ticker */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y-2 border-[#18181b] bg-[#faae2b] py-2.5 text-[#18181b]"
      >
        <div className="flex w-max animate-neo-ticker items-center gap-8 font-mono text-xs font-extrabold uppercase tracking-wide">
          {[...ticker, ...ticker].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-3 whitespace-nowrap">
              <span className="h-2 w-2 rounded-full bg-[#18181b]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <ImageLightbox
        open={zoomed}
        src="/screenshots/dashboard.png"
        alt="MyDevice Dashboard Zoom"
        onClose={() => setZoomed(false)}
      />
    </>
  );
}
