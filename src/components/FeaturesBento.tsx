"use client";

import { motion } from "framer-motion";
import { Activity, Command, HardDrive, Shield, Sparkles, Sliders } from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";

const ICONS = [Activity, Sparkles, HardDrive, Sliders, Shield, Command];

export function FeaturesBento() {
  const { lang } = useMyDevice();
  const copy = MYDEVICE_COPY[lang].features;

  return (
    <section id="features" className="relative scroll-mt-24 py-24">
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

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {copy.items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group glass-card relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-400 border border-emerald-400/20 transition group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-lg bg-white/5 px-2.5 py-1 font-mono text-[10px] text-emerald-300 border border-[var(--border-subtle)]">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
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
