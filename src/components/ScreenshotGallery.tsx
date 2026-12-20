"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";

export function ScreenshotGallery() {
  const { lang } = useMyDevice();
  const copy = MYDEVICE_COPY[lang].tour;
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const current = copy.items[activeIdx];

  return (
    <section id="tour" className="relative z-10 scroll-mt-20 py-16 sm:py-24">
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

        {/* Mobile: Horizontal Scrollable Pills */}
        <div className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-2 lg:hidden">
          {copy.items.map((item, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition ${
                  active
                    ? "border-orange-500 bg-orange-500 text-white"
                    : "acrylic-card text-[var(--text-secondary)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Desktop: 12-Col Split App Tour */}
        <div className="mt-5 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-12 lg:items-start">
          {/* Left 5 cols: Clickable Module Rows */}
          <div className="hidden space-y-2.5 lg:col-span-5 lg:block">
            {copy.items.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative w-full overflow-hidden rounded-xl p-4 text-left transition ${
                    active
                      ? "acrylic-panel border-orange-400/50"
                      : "acrylic-card opacity-80 hover:opacity-100"
                  }`}
                >
                  {active && (
                    <span className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-orange-400 to-sky-400" />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-bold">{item.label}</span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-orange-400">{item.short}</div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right 7 cols: Sticky Acrylic Screenshot Stage */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="acrylic-panel overflow-hidden rounded-2xl p-2.5 sm:p-3.5"
              >
                <div className="group relative overflow-hidden rounded-xl border border-white/10">
                  <img
                    src={current.src}
                    alt={current.label}
                    onClick={() => setZoomed(true)}
                    className="w-full cursor-zoom-in object-cover transition duration-300 group-hover:scale-[1.01]"
                  />
                  <button
                    type="button"
                    onClick={() => setZoomed(true)}
                    className="acrylic-panel absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[11px] text-[var(--text-primary)]"
                  >
                    <Maximize2 className="h-3.5 w-3.5 text-orange-400" />
                    {copy.zoomHint}
                  </button>
                </div>

                <div className="mt-3.5 flex flex-col gap-1 px-1 pb-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display text-base font-bold">{current.label}</h3>
                    <span className="font-mono text-[11px] text-sky-400">{current.short}</span>
                  </div>
                  <p className="max-w-md text-xs leading-relaxed text-[var(--text-secondary)] lg:hidden">
                    {current.desc}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setZoomed(false)}
              className="absolute top-5 right-5 rounded-lg bg-white/10 p-2.5 text-white hover:bg-white/20"
              aria-label="Close zoom"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={current.src}
              alt={current.label}
              className="max-h-[90vh] max-w-[95vw] rounded-xl border border-white/15 shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
