"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Download,
  Github,
  Heart,
  ShieldCheck,
  Star,
} from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";

export function FaqAndFooter() {
  const { lang, release } = useMyDevice();
  const faq = MYDEVICE_COPY[lang].faq;
  const cta = MYDEVICE_COPY[lang].ctaBottom;
  const footer = MYDEVICE_COPY[lang].footer;
  const statsLabels = MYDEVICE_COPY[lang].hero.githubStats;
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      <section id="faq" className="relative z-10 scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Trust & Live GitHub Transparency Card */}
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-sky-400">
                {faq.eyebrow}
              </span>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {faq.title}
              </h2>

              <div className="acrylic-panel mt-6 rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/15 text-sky-400">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold">{faq.trustTitle}</h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {faq.trustDesc}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--pill-bg)] p-3">
                    <div className="flex items-center gap-1.5 font-display text-lg font-bold text-amber-400">
                      <Star className="h-4 w-4 fill-amber-400" />
                      <span>
                        {release.stars !== null ? release.stars.toLocaleString() : "—"}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                      {statsLabels.starsLabel}
                    </div>
                  </div>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--pill-bg)] p-3">
                    <div className="flex items-center gap-1.5 font-display text-lg font-bold text-sky-400">
                      <Download className="h-4 w-4" />
                      <span>
                        {release.totalDownloads !== null
                          ? release.totalDownloads.toLocaleString()
                          : "—"}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                      {statsLabels.downloadsLabel}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    href="https://github.com/mosyahi/mydevice"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--pill-bg)] px-3 py-1.5 text-xs font-medium transition hover:border-orange-400/50"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                  <a
                    href="https://saweria.co/mosyahi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-400 transition hover:bg-amber-500/20"
                  >
                    <Heart className="h-3.5 w-3.5" />
                    Saweria
                  </a>
                  <a
                    href="https://mosyahi.my.id"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--pill-bg)] px-3 py-1.5 font-mono text-xs text-sky-400 transition hover:border-sky-400/50"
                  >
                    mosyahi.my.id
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Acrylic FAQ Accordion */}
            <div className="space-y-3 lg:col-span-7">
              {faq.items.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.q} className="acrylic-card overflow-hidden rounded-xl">
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="font-display text-sm font-semibold sm:text-base">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-orange-400 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[var(--border-subtle)] px-5 py-4 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Full-Width Download CTA Strip */}
          <div className="acrylic-panel mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border-orange-400/35 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="font-display text-2xl font-bold">{cta.title}</h3>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{cta.subtitle}</p>
            </div>
            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
              <a
                href={release.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:scale-[1.02]"
              >
                <Download className="h-4 w-4" />
                {cta.button} ({release.version})
              </a>
              <a
                href={release.releasePageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="acrylic-card inline-flex items-center justify-center gap-1.5 rounded-xl px-5 py-3 text-sm font-medium transition hover:border-sky-400/50"
              >
                {cta.allReleases}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-[var(--border-subtle)] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span>{footer.partOf}</span>
            <a
              href="https://mosyahi.my.id"
              className="font-mono font-semibold text-orange-400 hover:underline"
            >
              mosyahi.my.id
            </a>
          </div>
          <span>{footer.rights}</span>
        </div>
      </footer>
    </>
  );
}
