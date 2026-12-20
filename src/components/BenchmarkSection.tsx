"use client";

import { motion } from "framer-motion";
import { Check, Minus } from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";

export function BenchmarkSection() {
  const { lang } = useMyDevice();
  const copy = MYDEVICE_COPY[lang].compare;

  return (
    <section id="compare" className="relative z-10 scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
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

        {/* 3 Side-by-Side Acrylic Comparison Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {copy.cards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`relative rounded-2xl p-6 transition hover:-translate-y-1 ${
                card.featured
                  ? "acrylic-panel border-orange-400/50 shadow-xl shadow-orange-500/10"
                  : "acrylic-card"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-bold">{card.name}</h3>
                  <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                    {card.subtitle}
                  </p>
                </div>
                {card.badge && (
                  <span className="rounded-md bg-gradient-to-r from-orange-500 to-sky-500 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                    {card.badge}
                  </span>
                )}
              </div>

              {/* Animated Progress Bars */}
              <div className="mt-6 space-y-4">
                {card.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[var(--text-secondary)]">{m.label}</span>
                      <span
                        className={`font-mono font-semibold ${
                          card.featured ? "text-orange-400" : "text-[var(--text-primary)]"
                        }`}
                      >
                        {m.value}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${m.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                        className={`h-full rounded-full ${
                          card.featured
                            ? "bg-gradient-to-r from-orange-400 to-sky-400"
                            : "bg-zinc-500/60"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <ul className="mt-6 space-y-2 border-t border-[var(--border-subtle)] pt-5 text-xs sm:text-sm">
                {card.notes.map((note) => (
                  <li key={note} className="flex items-center gap-2 text-[var(--text-secondary)]">
                    {card.featured ? (
                      <Check className="h-4 w-4 shrink-0 text-orange-400" />
                    ) : (
                      <Minus className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                    )}
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
