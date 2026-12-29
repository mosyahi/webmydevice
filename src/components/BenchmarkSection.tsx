"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Minus } from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";

const CARD_PASTELS = ["#fef08a", "#bae6fd", "#bbf7d0"];

export function BenchmarkSection() {
  const { lang, release } = useMyDevice();
  const copy = MYDEVICE_COPY[lang].compare;

  return (
    <section
      id="compare"
      className="scroll-mt-20 border-y-2 border-[var(--border-color)] bg-[var(--bg-band)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="neo-sticker-sm inline-block rounded-md bg-[#fef08a] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#18181b]">
            {copy.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        {/* 3 Neo-Brutalist Visual Summary Bar Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {copy.summaryBars.map((group, gIdx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: gIdx * 0.06 }}
              className="neo-card rounded-2xl p-5"
            >
              <div
                style={{ backgroundColor: CARD_PASTELS[gIdx % CARD_PASTELS.length] }}
                className="mb-4 rounded-xl border-2 border-[#18181b] px-3 py-2 font-display text-sm font-black text-[#18181b]"
              >
                {group.title}
              </div>

              <div className="space-y-4">
                {group.items.map((item) => (
                  <div key={item.name}>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className={
                          item.featured
                            ? "font-extrabold"
                            : "font-semibold text-[var(--muted)]"
                        }
                      >
                        {item.name}
                      </span>
                      <span className="font-mono text-xs font-extrabold">
                        {gIdx === 0 && item.featured ? release.sizeLabel : item.value}
                      </span>
                    </div>
                    <div className="mt-1.5 h-3.5 w-full overflow-hidden rounded-full border-2 border-[#18181b] bg-[var(--bg-subtle)]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                        className={`h-full border-r-2 border-[#18181b] ${
                          item.featured ? "bg-[#faae2b]" : "bg-[#94a3b8]"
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
        <p className="mt-8 text-center font-mono text-[11px] font-bold text-[var(--muted)] lg:hidden">
          {copy.swipeHint}
        </p>

        {/* Full 14-Row Comprehensive Neo-Brutalist Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4 }}
          className="neo-card-lg mt-3 overflow-hidden rounded-2xl lg:mt-8"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2 border-[var(--border-color)] bg-[var(--bg-subtle)] font-mono text-[11px] font-extrabold uppercase tracking-wider">
                  <th className="sticky left-0 z-10 min-w-[180px] border-r-2 border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-4 sm:min-w-[220px] sm:px-5">
                    {copy.tableHeaders[0]}
                  </th>
                  <th
                    style={{ backgroundColor: "var(--table-best-head)" }}
                    className="min-w-[220px] border-r-2 border-[var(--border-color)] px-4 py-4 text-[#18181b] sm:px-5"
                  >
                    <span className="inline-flex items-center gap-2">
                      {copy.tableHeaders[1]} {release.version}
                      <span className="rounded-md border border-[#18181b] bg-white px-1.5 py-0.5 text-[9px] font-black text-[#18181b]">
                        BEST
                      </span>
                    </span>
                  </th>
                  <th className="min-w-[190px] border-r-2 border-[var(--border-color)] px-4 py-4 sm:px-5">
                    {copy.tableHeaders[2]}
                  </th>
                  <th className="min-w-[190px] px-4 py-4 sm:px-5">{copy.tableHeaders[3]}</th>
                </tr>
              </thead>
              <tbody>
                {copy.rows.map((row, idx) => (
                  <tr
                    key={row[0]}
                    className={`border-b border-[var(--border-color)]/35 last:border-0 ${
                      idx % 2 === 1 ? "bg-[var(--bg-subtle)]/50" : "bg-[var(--bg-card)]"
                    }`}
                  >
                    <td className="sticky left-0 z-10 border-r-2 border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-3.5 font-extrabold sm:px-5">
                      {row[0]}
                    </td>
                    <td
                      style={{
                        backgroundColor: "var(--table-best-cell)",
                        color: "var(--table-best-ink)",
                      }}
                      className="border-r-2 border-[var(--border-color)] px-4 py-3.5 font-bold sm:px-5"
                    >
                      <span className="inline-flex items-start gap-2">
                        <CheckCircle2
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                        />
                        <span>
                          {idx === 0 ? `${release.sizeLabel} (NSIS, LTO)` : row[1]}
                        </span>
                      </span>
                    </td>
                    <td className="border-r-2 border-[var(--border-color)] px-4 py-3.5 text-[var(--muted)] sm:px-5">
                      <span className="inline-flex items-start gap-2">
                        <Minus aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 opacity-60" />
                        <span>{row[2]}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-[var(--muted)] sm:px-5">
                      <span className="inline-flex items-start gap-2">
                        <Minus aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 opacity-60" />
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
