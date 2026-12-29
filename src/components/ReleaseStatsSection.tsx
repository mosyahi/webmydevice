"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";

const BAR_COLORS = [
  "#82e4d8",
  "#bae6fd",
  "#ddd6fe",
  "#fed7aa",
  "#bbf7d0",
  "#faae2b",
];

export function ReleaseStatsSection() {
  const { lang, release } = useMyDevice();
  const copy = MYDEVICE_COPY[lang].releaseStats;

  const maxDownloads = Math.max(
    1,
    ...release.releaseBars.map((bar) => bar.downloads)
  );

  return (
    <section
      id="releases"
      className="scroll-mt-20 mx-auto max-w-6xl px-4 pb-14 pt-2 sm:px-6 sm:pb-20"
    >
      <div className="mb-8 max-w-2xl">
        <span className="neo-sticker-sm inline-block rounded-md bg-[#bae6fd] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#18181b]">
          {copy.badge}
        </span>
        <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl">
          {copy.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          {copy.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left 7 cols: Live GitHub Release Downloads Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4 }}
          className="neo-card rounded-2xl p-5 sm:p-6 lg:col-span-7"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-extrabold sm:text-lg">
                {copy.downloadsTitle}
              </h3>
              <p className="font-mono text-xs text-[var(--muted)]">
                {copy.downloadsSub}:{" "}
                {release.totalDownloads.toLocaleString("en-US")}+
              </p>
            </div>
            <span className="rounded-md border-2 border-[#18181b] bg-[#bbf7d0] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#18181b]">
              {copy.liveApi}
            </span>
          </div>

          <div className="flex h-52 items-end justify-between gap-2 border-b-2 border-[var(--border-color)] px-1 pb-2 sm:gap-4 sm:px-3">
            {release.releaseBars.map((bar, idx) => {
              const heightPct = Math.max(
                10,
                Math.round((bar.downloads / maxDownloads) * 100)
              );
              const fill = BAR_COLORS[idx % BAR_COLORS.length];
              return (
                <div
                  key={bar.tag}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                >
                  <span className="font-mono text-[10px] font-extrabold sm:text-xs">
                    {bar.downloads.toLocaleString("en-US")}
                  </span>
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${heightPct}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.7,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ backgroundColor: fill }}
                    className="w-full max-w-[52px] rounded-t-lg border-2 border-[#18181b] shadow-[2px_0_0_var(--shadow-color)]"
                  />
                </div>
              );
            })}
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2 px-1 sm:gap-4 sm:px-3">
            {release.releaseBars.map((bar) => (
              <span
                key={`lbl-${bar.tag}`}
                className="flex-1 truncate text-center font-mono text-[10px] font-bold text-[var(--muted)] sm:text-[11px]"
              >
                {bar.tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right 5 cols: Architecture Composition & Release Totals */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="neo-card flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-5"
        >
          <div>
            <h3 className="mb-4 font-display text-base font-extrabold">
              {copy.stackTitle}
            </h3>
            <div className="space-y-4">
              {copy.stackBars.map((item, idx) => (
                <div key={item.label}>
                  <div className="mb-1.5 flex items-center justify-between text-xs font-extrabold">
                    <span>{item.label}</span>
                    <span className="font-mono">{item.pct}%</span>
                  </div>
                  <div className="h-4 w-full overflow-hidden rounded-full border-2 border-[#18181b] bg-[var(--bg-subtle)]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.pct}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.75,
                        delay: idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{ backgroundColor: item.color }}
                      className="h-full border-r-2 border-[#18181b]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t-2 border-[var(--border-color)] pt-4">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-subtle)] px-3 py-2.5 text-center">
                <div className="font-display text-lg font-black">
                  {release.totalReleases.toLocaleString("en-US")}
                </div>
                <div className="font-mono text-[10px] font-bold text-[var(--muted)]">
                  {copy.releasesLabel}
                </div>
              </div>
              <div className="rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-subtle)] px-3 py-2.5 text-center">
                <div className="flex items-center justify-center gap-1 font-display text-lg font-black">
                  {release.stars.toLocaleString("en-US")}
                  <Star
                    aria-hidden="true"
                    className="h-3.5 w-3.5 fill-[#faae2b] text-[#18181b]"
                  />
                </div>
                <div className="font-mono text-[10px] font-bold text-[var(--muted)]">
                  {copy.starsLabel}
                </div>
              </div>
            </div>

            <a
              href={release.releasePageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn-surface flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2 font-mono text-xs font-extrabold"
            >
              <span>{copy.viewReleases}</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
