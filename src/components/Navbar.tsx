"use client";

import { useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Download, Menu, Moon, Star, Sun, X } from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";

export function Navbar() {
  const { lang, setLang, theme, toggleTheme, release } = useMyDevice();
  const copy = MYDEVICE_COPY[lang].nav;
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  const links = [
    { href: "#tour", label: copy.tour },
    { href: "#architecture", label: copy.architecture },
    { href: "#compare", label: copy.compare },
    { href: "#faq", label: copy.faq },
  ];

  const starsLabel = release.stars !== null ? release.stars.toLocaleString() : "—";
  const downloadsLabel =
    release.totalDownloads !== null ? release.totalDownloads.toLocaleString() : "—";

  return (
    <header className="acrylic-bar sticky top-0 z-50 w-full border-b">
      {/* Subtle Copper-to-Azure bottom scroll indicator */}
      <motion.div
        style={{ scaleX }}
        className="absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-gradient-to-r from-orange-500 via-amber-400 to-sky-400"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand */}
        <div className="flex items-center gap-3">
          <a href="#top" className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="MyDevice"
              className="h-8 w-8 rounded-lg object-contain"
            />
            <span className="font-display text-base font-bold tracking-tight">MyDevice</span>
          </a>
          <span className="hidden rounded-md border border-orange-500/30 bg-orange-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-orange-400 sm:inline-block">
            {release.version}
          </span>
        </div>

        {/* Center: Clean edge-to-edge nav links */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-[var(--text-secondary)] md:flex">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Live GitHub Badges + Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Mobile-visible compact Stars badge */}
          <a
            href="https://github.com/mosyahi/mydevice"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-amber-400/30 bg-amber-500/10 px-2 py-1 font-mono text-[11px] font-semibold text-amber-400 lg:hidden"
            aria-label="GitHub Stars"
          >
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span>{starsLabel}</span>
          </a>

          <div className="hidden items-center gap-1.5 lg:flex">
            <a
              href="https://github.com/mosyahi/mydevice"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition hover:border-orange-400/50 hover:text-[var(--text-primary)]"
              aria-label="GitHub Stars"
            >
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span>{starsLabel}</span>
            </a>
            <a
              href={release.releasePageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition hover:border-sky-400/50 hover:text-[var(--text-primary)]"
              aria-label="Total GitHub Downloads"
            >
              <Download className="h-3.5 w-3.5 text-sky-400" />
              <span>{downloadsLabel}</span>
            </a>
          </div>

          <div className="flex items-center rounded-lg border border-[var(--border-subtle)] bg-white/[0.04] p-0.5 font-mono text-[11px]">
            {(["id", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`rounded-md px-2 py-1 uppercase transition-colors ${
                  lang === code
                    ? "bg-orange-500 font-semibold text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-white/[0.04] text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-sky-600" />
            )}
          </button>

          <a
            href={release.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-lg bg-orange-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm shadow-orange-500/30 transition hover:bg-orange-600 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            {copy.download}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-white/[0.04] text-[var(--text-secondary)] md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[var(--border-subtle)] md:hidden"
          >
            <div className="space-y-1 px-4 pt-3 pb-4">
              {links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-white/5 hover:text-[var(--text-primary)]"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 flex items-center gap-2 pt-3 border-t border-[var(--border-subtle)]">
                <a
                  href="https://github.com/mosyahi/mydevice"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-white/[0.04] px-3 py-2 font-mono text-xs text-[var(--text-secondary)]"
                >
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span>{starsLabel}</span>
                </a>
                <a
                  href={release.releasePageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-white/[0.04] px-3 py-2 font-mono text-xs text-[var(--text-secondary)]"
                >
                  <Download className="h-3.5 w-3.5 text-sky-400" />
                  <span>{downloadsLabel}</span>
                </a>
              </div>
              <a
                href={release.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4" />
                {copy.download} ({release.version})
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
