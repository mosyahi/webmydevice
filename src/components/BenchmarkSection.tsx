"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";

export function BenchmarkSection() {
  const { lang } = useMyDevice();
  const copy = MYDEVICE_COPY[lang].benchmark;

  return (
    <section id="benchmark" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold tracking-[0.22em] text-emerald-400">
            {copy.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        {/* Visual RAM & Installer Size Bars */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {[
            {
              title: lang === "id" ? "Ukuran Installer (Lebih Kecil Lebih Baik)" : "Installer Size (Smaller is Better)",
              bars: [
                { name: "MyDevice (Rust/Tauri)", val: "~3.7 MB", pct: 4, highlight: true },
                { name: "Commercial Cleaners", val: "40–90 MB", pct: 55, highlight: false },
                { name: "Electron Utilities", val: "80–150 MB", pct: 95, highlight: false },
              ],
            },
            {
              title: lang === "id" ? "Konsumsi RAM di Tray (Lebih Kecil Lebih Baik)" : "Background Tray RAM (Smaller is Better)",
              bars: [
                { name: "MyDevice (Auto-Trim)", val: "~18 MB", pct: 6, highlight: true },
                { name: "Commercial Cleaners", val: "100–300 MB", pct: 60, highlight: false },
                { name: "Electron Utilities", val: "180–450 MB", pct: 96, highlight: false },
              ],
            },
          ].map((card) => (
            <div key={card.title} className="glass-card rounded-3xl p-6">
              <div className="font-display text-sm font-bold">{card.title}</div>
              <div className="mt-5 space-y-4">
                {card.bars.map((b) => (
                  <div key={b.name}>
                    <div className="flex items-center justify-between text-xs">
                      <span className={b.highlight ? "font-semibold text-emerald-400" : "text-[var(--text-secondary)]"}>
                        {b.name}
                      </span>
                      <span className="font-mono text-xs">{b.val}</span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${b.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        className={`h-full rounded-full ${
                          b.highlight
                            ? "bg-gradient-to-r from-emerald-400 to-cyan-400"
                            : "bg-slate-500/50"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Full Comparison Table */}
        <div className="mt-8 overflow-x-auto rounded-3xl glass-card">
          <table className="w-full min-w-[640px] text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                {copy.columns.map((col, idx) => (
                  <th
                    key={col}
                    className={`px-5 py-4 ${idx === 1 ? "text-emerald-400 bg-emerald-500/5" : ""}`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {copy.rows.map((row) => (
                <tr key={row[0]} className="border-b border-[var(--border-subtle)] last:border-0">
                  <td className="px-5 py-3.5 font-medium">{row[0]}</td>
                  <td className="px-5 py-3.5 font-semibold text-emerald-400 bg-emerald-500/5">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      {row[1]}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)]">{row[2]}</td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)]">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
