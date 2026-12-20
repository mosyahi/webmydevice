"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Minus } from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";

export function BenchmarkSection() {
  const { lang } = useMyDevice();
  const copy = MYDEVICE_COPY[lang].compare;

  return (
    <section id="compare" className="relative z-10 scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-orange-400">
            {copy.eyebrow}
          </span>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        {/* 3 Compact Visual Summary Bar Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {copy.summaryBars.map((group, gIdx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: gIdx * 0.06 }}
              className="acrylic-card rounded-2xl p-5"
            >
              <div className="font-display text-sm font-bold">{group.title}</div>
              <div className="mt-4 space-y-3.5">
                {group.items.map((item) => (
                  <div key={item.name}>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className={
                          item.featured
                            ? "font-semibold text-orange-400"
                            : "text-[var(--text-secondary)]"
                        }
                      >
                        {item.name}
                      </span>
                      <span className="font-mono text-xs font-medium">{item.value}</span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--track-bg)]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className={`h-full rounded-full ${
                          item.featured
                            ? "bg-gradient-to-r from-orange-400 to-sky-400"
                            : "bg-zinc-500/55"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Swipe Hint */}
        <p className="mt-8 text-center font-mono text-[11px] text-[var(--text-muted)] lg:hidden">
          {copy.swipeHint}
        </p>

        {/* Full 14-Row Comprehensive Acrylic Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="acrylic-panel mt-3 overflow-hidden rounded-2xl lg:mt-8"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-tint)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  <th className="sticky left-0 z-10 min-w-[180px] border-r border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-4 sm:min-w-[220px] sm:px-5">
                    {copy.tableHeaders[0]}
                  </th>
                  <th className="min-w-[220px] border-r border-orange-500/25 bg-[var(--highlight-head-bg)] px-4 py-4 text-[var(--highlight-text)] sm:px-5">
                    <span className="inline-flex items-center gap-2">
                      {copy.tableHeaders[1]}
                      <span className="rounded bg-orange-500 px-1.5 py-0.5 text-[9px] font-bold text-white">
                        BEST
                      </span>
                    </span>
                  </th>
                  <th className="min-w-[190px] border-r border-[var(--border-subtle)] px-4 py-4 sm:px-5">
                    {copy.tableHeaders[2]}
                  </th>
                  <th className="min-w-[190px] px-4 py-4 sm:px-5">{copy.tableHeaders[3]}</th>
                </tr>
              </thead>
              <tbody>
                {copy.rows.map((row, idx) => (
                  <tr
                    key={row[0]}
                    className={`border-b border-[var(--border-subtle)] transition-colors last:border-0 hover:bg-white/[0.03] ${
                      idx % 2 === 1 ? "bg-white/[0.015]" : ""
                    }`}
                  >
                    <td className="sticky left-0 z-10 border-r border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3.5 font-medium text-[var(--text-primary)] sm:px-5">
                      {row[0]}
                    </td>
                    <td className="border-r border-orange-500/20 bg-[var(--highlight-cell-bg)] px-4 py-3.5 font-semibold text-[var(--highlight-text)] sm:px-5">
                      <span className="inline-flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                        <span>{row[1]}</span>
                      </span>
                    </td>
                    <td className="border-r border-[var(--border-subtle)] px-4 py-3.5 text-[var(--text-secondary)] sm:px-5">
                      <span className="inline-flex items-start gap-2">
                        <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                        <span>{row[2]}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-[var(--text-secondary)] sm:px-5">
                      <span className="inline-flex items-start gap-2">
                        <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                        <span>{row[3]}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
