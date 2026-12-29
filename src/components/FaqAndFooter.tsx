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

export function FaqSection() {
  const { lang, release } = useMyDevice();
  const faq = MYDEVICE_COPY[lang].faq;
  const cta = MYDEVICE_COPY[lang].ctaBottom;
  const statsLabels = MYDEVICE_COPY[lang].hero.githubStats;
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Trust & Live GitHub Transparency Card */}
          <div className="lg:col-span-5">
            <span className="neo-sticker-sm inline-block rounded-md bg-[#fecdd3] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#18181b]">
              {faq.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl">
              {faq.title}
            </h2>

            <div className="neo-card-lg mt-6 rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <div className="neo-sticker-sm flex h-10 w-10 items-center justify-center rounded-xl bg-[#82e4d8] text-[#18181b]">
                  <ShieldCheck aria-hidden="true" className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-black">{faq.trustTitle}</h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                {faq.trustDesc}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="neo-sticker-sm rounded-xl bg-[#fef08a] p-3 text-[#18181b]">
                  <div className="flex items-center gap-1.5 font-display text-xl font-black leading-none">
                    <Star aria-hidden="true" className="h-4 w-4 fill-[#18181b]" />
                    <span>
                      {release.stars !== null ? release.stars.toLocaleString("en-US") : "—"}
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-[10px] font-bold opacity-85">
                    {statsLabels.starsLabel}
                  </div>
                </div>
                <div className="neo-sticker-sm rounded-xl bg-[#a5f3fc] p-3 text-[#18181b]">
                  <div className="flex items-center gap-1.5 font-display text-xl font-black leading-none">
                    <Download aria-hidden="true" className="h-4 w-4" />
                    <span>
                      {release.totalDownloads !== null
                        ? release.totalDownloads.toLocaleString("en-US")
                        : "—"}
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-[10px] font-bold opacity-85">
                    {statsLabels.downloadsLabel}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href="https://github.com/mosyahi/mydevice"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-btn-surface inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold"
                >
                  <Github aria-hidden="true" className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href="https://saweria.co/mosyahi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-btn inline-flex items-center gap-1.5 rounded-lg bg-[#faae2b] px-3 py-1.5 text-xs font-extrabold text-[#18181b]"
                >
                  <Heart aria-hidden="true" className="h-3.5 w-3.5" />
                  Saweria
                </a>
                <a
                  href="https://mosyahi.my.id"
                  className="neo-btn-surface inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-bold"
                >
                  mosyahi.my.id
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Neo-Brutalist FAQ Accordion */}
          <div className="space-y-3 lg:col-span-7">
            {faq.items.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className="neo-card overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition ${
                      isOpen ? "bg-[#fff4d6] text-[#18181b]" : ""
                    }`}
                  >
                    <span className="font-display text-sm font-black sm:text-base">
                      {item.q}
                    </span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181b] bg-[#faae2b] text-[#18181b]">
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t-2 border-[var(--border-color)] bg-[var(--bg-card)] px-5 py-4 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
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

        {/* Bottom Saweria Yellow CTA Banner */}
        <div className="neo-banner mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#faae2b] p-6 text-[#18181b] sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-xl">
            <h3 className="font-display text-2xl font-black leading-tight sm:text-3xl">
              {cta.title}
            </h3>
            <p className="mt-1.5 text-sm font-semibold opacity-85">{cta.subtitle}</p>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <a
              href={release.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-black text-[#18181b]"
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              {cta.button} ({release.version})
            </a>
            <a
              href={release.releasePageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#82e4d8] px-5 py-3 text-sm font-black text-[#18181b]"
            >
              {cta.allReleases}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
  );
}

export function SiteFooter() {
  const { lang } = useMyDevice();
  const footer = MYDEVICE_COPY[lang].footer;

  return (
    <footer className="border-t-2 border-[var(--border-color)] bg-[var(--bg-card)] py-7">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 font-mono text-xs font-bold text-[var(--muted)] sm:flex-row sm:px-6">
        <div className="flex items-center gap-2">
          <span>{footer.partOf}</span>
          <a
            href="https://mosyahi.my.id"
            className="rounded-md border-2 border-[#18181b] bg-[#faae2b] px-2 py-0.5 font-extrabold text-[#18181b] transition hover:-translate-y-0.5"
          >
            mosyahi.my.id
          </a>
        </div>
        <span>{footer.rights}</span>
      </div>
    </footer>
  );
}

export function FaqAndFooter() {
  return (
    <>
      <FaqSection />
      <SiteFooter />
    </>
  );
}
