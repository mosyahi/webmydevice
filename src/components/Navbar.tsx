"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Download, Moon, Sun } from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";

export function Navbar() {
  const { lang, setLang, theme, toggleTheme, release } = useMyDevice();
  const copy = MYDEVICE_COPY[lang].nav;

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55 }}
      className="fixed top-4 left-0 right-0 z-50 mx-auto max-w-6xl px-4"
    >
      <nav className="glass-panel flex items-center justify-between rounded-2xl px-3.5 py-2 shadow-2xl shadow-black/25 sm:px-5">
        <div className="flex items-center gap-3">
          <a href="#top" className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="MyDevice"
              className="h-8 w-8 rounded-xl object-contain"
            />
            <div className="leading-none">
              <div className="font-display text-sm font-bold tracking-tight">MyDevice</div>
              <div className="font-mono text-[10px] text-emerald-400">{release.version}</div>
            </div>
          </a>

          <a
            href="https://mosyahi.my.id"
            className="hidden items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-white/5 px-2 py-1 font-mono text-[10px] text-[var(--text-muted)] transition hover:border-emerald-400/40 hover:text-[var(--text-primary)] lg:inline-flex"
          >
            <ArrowLeft className="h-3 w-3" />
            {copy.ecosystem}
          </a>
        </div>

        <div className="hidden items-center gap-6 text-xs font-medium text-[var(--text-secondary)] md:flex">
          <a href="#screenshots" className="transition hover:text-[var(--text-primary)]">
            {copy.screenshots}
          </a>
          <a href="#features" className="transition hover:text-[var(--text-primary)]">
            {copy.features}
          </a>
          <a href="#benchmark" className="transition hover:text-[var(--text-primary)]">
            {copy.benchmark}
          </a>
          <a href="#faq" className="transition hover:text-[var(--text-primary)]">
            {copy.faq}
          </a>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-xl border border-[var(--border-subtle)] bg-white/5 p-0.5 font-mono text-[11px]">
            {(["id", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`relative rounded-lg px-2 py-1 uppercase transition-colors ${
                  lang === code ? "text-white" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {lang === code && (
                  <motion.span
                    layoutId="mydevice-lang-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600"
                  />
                )}
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/5 text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-emerald-600" />}
          </button>

          <a
            href={release.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:scale-[1.03] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            {copy.download}
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
