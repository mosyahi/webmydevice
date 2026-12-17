"use client";

import { motion } from "framer-motion";
import { Cpu, Download, Github, ShieldCheck, Zap } from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";

export function HeroDownload() {
  const { lang, release } = useMyDevice();
  const copy = MYDEVICE_COPY[lang].hero;

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 bg-grid-pattern">
      {/* Ambient Emerald / Teal Aurora */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/18 blur-[130px]" />
      <div className="pointer-events-none absolute top-40 right-1/6 h-[300px] w-[300px] rounded-full bg-cyan-500/14 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 font-mono text-xs text-emerald-300"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          {copy.badge}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl"
        >
          {copy.titleLine1}{" "}
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
            {copy.titleAccent}
          </span>{" "}
          <span className="block mt-1">{copy.titleLine2}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-lg"
        >
          {copy.subtitle}
        </motion.p>

        {/* Primary Download CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <a
            href={release.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-7 py-4 text-sm font-bold text-white shadow-2xl shadow-emerald-500/30 transition hover:scale-[1.02] hover:shadow-emerald-500/45"
          >
            <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            <span>
              {copy.ctaDownload} ({release.version})
            </span>
            <span className="rounded-lg bg-black/20 px-2 py-0.5 font-mono text-[11px]">
              {release.sizeLabel}
            </span>
          </a>

          <a
            href="https://github.com/mosyahi/mydevice"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card inline-flex items-center gap-2 rounded-2xl px-6 py-4 text-sm font-semibold transition hover:border-emerald-400/50"
          >
            <Github className="h-4 w-4" />
            {copy.ctaGithub}
          </a>
        </motion.div>

        <p className="mt-4 font-mono text-xs text-[var(--text-muted)]">{copy.ctaNote}</p>

        {/* Live Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {copy.stats.map((s) => (
            <div key={s.label} className="glass-card rounded-2xl p-4">
              <div className="font-display text-2xl font-bold text-emerald-400">{s.value}</div>
              <div className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Hero App Window Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-14 max-w-5xl"
        >
          {/* Floating Telemetry Badges */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="glass-panel absolute -top-5 -left-2 z-20 hidden items-center gap-2 rounded-2xl px-3.5 py-2 text-xs shadow-xl lg:flex"
          >
            <Cpu className="h-4 w-4 text-emerald-400" />
            <span className="font-mono">Idle CPU: 0.2%</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
            className="glass-panel absolute -bottom-5 -right-2 z-20 hidden items-center gap-2 rounded-2xl px-3.5 py-2 text-xs shadow-xl lg:flex"
          >
            <ShieldCheck className="h-4 w-4 text-cyan-400" />
            <span className="font-mono">100% Local · Zero Telemetry</span>
          </motion.div>

          <div className="glass-card overflow-hidden rounded-3xl p-2 sm:p-3 shadow-[0_30px_90px_rgba(16,185,129,0.18)] border border-emerald-400/25">
            <div className="mb-2 flex items-center justify-between px-3 py-1.5 font-mono text-[11px] text-[var(--text-muted)]">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="flex items-center gap-1.5 text-emerald-300">
                <Zap className="h-3 w-3" />
                mydevice.exe — {release.version}
              </span>
              <span>Win32 / Rust</span>
            </div>
            <img
              src="/screenshots/dashboard.png"
              alt="MyDevice Windows System Overview Dashboard"
              className="w-full rounded-2xl border border-white/10 object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
