"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, Moon, Star, Sun, X } from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";

export function Navbar() {
  const { lang, setLang, theme, toggleTheme, release, scrollToSection } = useMyDevice();
  const copy = MYDEVICE_COPY[lang].nav;
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    closeMobile = false
  ) => {
    e.preventDefault();
    if (closeMobile) {
      setMenuOpen(false);
      window.setTimeout(() => {
        scrollToSection(href);
      }, 220);
      return;
    }
    scrollToSection(href);
  };

  const links = [
    { href: "#tour", label: copy.tour },
    { href: "#architecture", label: copy.architecture },
    { href: "#compare", label: copy.compare },
    { href: "#reviews", label: copy.reviews },
    { href: "#faq", label: copy.faq },
  ];

  const starsLabel = release.stars !== null ? release.stars.toLocaleString("en-US") : "—";
  const downloadsLabel =
    release.totalDownloads !== null ? release.totalDownloads.toLocaleString("en-US") : "—";

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-[var(--border-color)] bg-[var(--bg-card)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: Brand */}
        <div className="flex items-center gap-2.5">
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, "#top", menuOpen)}
            className="group flex items-center gap-2.5"
          >
            <div className="neo-sticker-sm flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white transition-transform group-hover:-translate-y-0.5">
              <img
                src="/logo.png"
                alt="MyDevice"
                width={24}
                height={24}
                className="h-6 w-6 rounded object-contain"
              />
            </div>
            <div className="leading-none">
              <div className="font-display text-base font-extrabold tracking-tight">MyDevice</div>
              <div className="font-mono text-[10px] text-[var(--muted)]">windows utility</div>
            </div>
          </a>
          <span className="neo-sticker-sm hidden rounded-md bg-[#fed7aa] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#18181b] sm:inline-block">
            {release.version}
          </span>
        </div>

        {/* Center: Clean Nav Links */}
        <nav aria-label="Navigasi Utama" className="hidden items-center gap-5 text-xs font-extrabold md:flex">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="rounded-md px-2 py-1 transition hover:bg-[#faae2b] hover:text-[#18181b]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Live GitHub Badges + Controls */}
        <div className="flex items-center gap-2">
          {/* Mobile-visible compact Stars badge */}
          <a
            href="https://github.com/mosyahi/mydevice"
            target="_blank"
            rel="noopener noreferrer"
            className="neo-sticker-sm inline-flex h-8 items-center gap-1 rounded-lg bg-[#fef08a] px-2 font-mono text-[11px] font-extrabold text-[#18181b] lg:hidden"
            aria-label="GitHub Stars"
          >
            <Star aria-hidden="true" className="h-3 w-3 fill-[#18181b] text-[#18181b]" />
            <span>{starsLabel}</span>
          </a>

          <div className="hidden items-center gap-1.5 lg:flex">
            <a
              href="https://github.com/mosyahi/mydevice"
              target="_blank"
              rel="noopener noreferrer"
              className="neo-sticker-sm inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#fef08a] px-2.5 font-mono text-[11px] font-extrabold text-[#18181b] transition hover:-translate-y-0.5"
              aria-label="GitHub Stars"
            >
              <Star aria-hidden="true" className="h-3.5 w-3.5 fill-[#18181b] text-[#18181b]" />
              <span>{starsLabel}</span>
            </a>
            <a
              href={release.releasePageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-sticker-sm inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#bae6fd] px-2.5 font-mono text-[11px] font-extrabold text-[#18181b] transition hover:-translate-y-0.5"
              aria-label="Total GitHub Downloads"
            >
              <Download aria-hidden="true" className="h-3.5 w-3.5 text-[#18181b]" />
              <span>{downloadsLabel}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setLang(lang === "id" ? "en" : "id")}
            className="neo-btn-surface h-9 rounded-lg px-2.5 font-mono text-xs font-bold uppercase"
            aria-label="Switch language"
          >
            {lang}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="neo-btn-surface flex h-9 w-9 items-center justify-center rounded-lg"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun aria-hidden="true" className="h-4 w-4 text-[#faae2b]" />
            ) : (
              <Moon aria-hidden="true" className="h-4 w-4" />
            )}
          </button>

          <a
            href={release.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="neo-btn hidden h-9 items-center gap-1.5 rounded-lg bg-[#faae2b] px-3.5 text-xs font-extrabold text-[#18181b] sm:inline-flex"
          >
            <Download aria-hidden="true" className="h-3.5 w-3.5" />
            {copy.download}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="neo-btn-surface flex h-9 w-9 items-center justify-center rounded-lg md:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Menu aria-hidden="true" className="h-4 w-4" />
            )}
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
            transition={{ duration: 0.18 }}
            className="overflow-hidden border-t-2 border-[var(--border-color)] bg-[var(--bg-card)] md:hidden"
          >
            <div className="space-y-1.5 px-4 pt-3 pb-4">
              {links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, true)}
                  className="block rounded-lg border-2 border-transparent px-3 py-2 text-sm font-bold hover:border-[#18181b] hover:bg-[#faae2b] hover:text-[#18181b]"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 flex items-center gap-2 border-t-2 border-[var(--border-color)] pt-3">
                <a
                  href="https://github.com/mosyahi/mydevice"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-sticker-sm inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#fef08a] px-3 py-2 font-mono text-xs font-extrabold text-[#18181b]"
                >
                  <Star aria-hidden="true" className="h-3.5 w-3.5 fill-[#18181b] text-[#18181b]" />
                  <span>{starsLabel}</span>
                </a>
                <a
                  href={release.releasePageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-sticker-sm inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#bae6fd] px-3 py-2 font-mono text-xs font-extrabold text-[#18181b]"
                >
                  <Download aria-hidden="true" className="h-3.5 w-3.5 text-[#18181b]" />
                  <span>{downloadsLabel}</span>
                </a>
              </div>
              <a
                href={release.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="neo-btn mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#faae2b] px-4 py-2.5 text-sm font-extrabold text-[#18181b]"
              >
                <Download aria-hidden="true" className="h-4 w-4" />
                {copy.download} ({release.version})
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
