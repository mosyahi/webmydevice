"use client";

import { motion } from "framer-motion";
import { Activity, HardDrive, ShieldCheck, Sparkles } from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";

const ICONS = [Activity, Sparkles, HardDrive, ShieldCheck];
const ACCENTS = [
  "text-orange-400 bg-orange-500/15 border-orange-500/30",
  "text-sky-400 bg-sky-500/15 border-sky-500/30",
  "text-amber-400 bg-amber-500/15 border-amber-500/30",
  "text-cyan-400 bg-cyan-500/15 border-cyan-500/30",
];

export function FeaturesBento() {
  const { lang } = useMyDevice();
  const copy = MYDEVICE_COPY[lang].pillars;

  return (
    <section id="architecture" className="relative z-10 scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-sky-400">
            {copy.eyebrow}
          </span>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        {/* Asymmetric 4-Pillar Acrylic Bento */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {copy.items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const accent = ACCENTS[idx % ACCENTS.length];
            const spanClass = item.wide ? "md:col-span-7" : "md:col-span-5";

            return (
              <motion.div
                key={item.tag}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                className={`acrylic-card group rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-white/25 ${spanClass}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-muted)]">
                      {item.tag}
                    </span>
                  </div>
                  <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--pill-bg)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                    {item.metric}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
