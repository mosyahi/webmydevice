"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Download, Github, Heart } from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";

export function FaqAndFooter() {
  const { lang, release } = useMyDevice();
  const faq = MYDEVICE_COPY[lang].faq;
  const cta = MYDEVICE_COPY[lang].ctaBottom;
  const footer = MYDEVICE_COPY[lang].footer;
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      <section id="faq" className="relative scroll-mt-24 py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center">
            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-emerald-400">
              {faq.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {faq.title}
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {faq.items.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className="glass-card overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-sm font-semibold sm:text-base">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-emerald-400 transition-transform duration-300 ${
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
                        transition={{ duration: 0.24 }}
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

          {/* Bottom Download Banner */}
          <div className="relative mt-20 overflow-hidden rounded-3xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-cyan-500/15 p-8 text-center sm:p-12">
            <h3 className="font-display text-2xl font-bold sm:text-3xl">{cta.title}</h3>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-secondary)]">
              {cta.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={release.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-emerald-500/30 transition hover:scale-[1.02]"
              >
                <Download className="h-4 w-4" />
                {cta.button} ({release.version})
              </a>
              <a
                href={release.releasePageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card inline-flex items-center gap-1.5 rounded-2xl px-5 py-3.5 text-sm font-medium transition hover:border-emerald-400/40"
              >
                {cta.allReleases}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--border-subtle)] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-[var(--text-muted)] sm:flex-row">
          <div className="flex flex-wrap items-center gap-2">
            <span>{footer.partOf}</span>
            <a
              href="https://mosyahi.my.id"
              className="font-mono font-semibold text-emerald-400 hover:underline"
            >
              mosyahi.my.id
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span>{footer.rights}</span>
            <a
              href="https://github.com/mosyahi/mydevice"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://saweria.co/mosyahi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300"
            >
              <Heart className="h-3.5 w-3.5" />
              Saweria
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
