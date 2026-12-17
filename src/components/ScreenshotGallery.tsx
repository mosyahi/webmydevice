"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";

export function ScreenshotGallery() {
  const { lang } = useMyDevice();
  const copy = MYDEVICE_COPY[lang].screenshots;
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const current = copy.items[activeIdx];

  return (
    <section id="screenshots" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center max-w-2xl mx-auto">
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

        {/* Interactive Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {copy.items.map((item, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "text-white"
                    : "border border-[var(--border-subtle)] bg-white/[0.03] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="screenshot-tab"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/20"
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Active Screenshot Stage */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.985 }}
              transition={{ duration: 0.3 }}
              className="glass-card overflow-hidden rounded-3xl p-3 sm:p-4"
            >
              <div className="group relative overflow-hidden rounded-2xl border border-white/10">
                <img
                  src={current.src}
                  alt={current.label}
                  onClick={() => setZoomed(true)}
                  className="w-full cursor-zoom-in object-cover transition duration-500 group-hover:scale-[1.01]"
                />
                <button
                  type="button"
                  onClick={() => setZoomed(true)}
                  className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-xl bg-black/65 px-3 py-1.5 font-mono text-[11px] text-white backdrop-blur-md border border-white/15 transition hover:bg-black/85"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-emerald-400" />
                  Zoom
                </button>
              </div>
              <div className="mt-4 flex flex-col justify-between gap-2 px-2 pb-1 sm:flex-row sm:items-center">
                <h3 className="font-display text-lg font-bold">{current.label}</h3>
                <p className="max-w-2xl text-xs leading-relaxed text-[var(--text-secondary)] sm:text-right sm:text-sm">
                  {current.desc}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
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
              className="absolute top-5 right-5 rounded-xl bg-white/10 p-2.5 text-white hover:bg-white/20"
              aria-label="Close zoom"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={current.src}
              alt={current.label}
              className="max-h-[90vh] max-w-[95vw] rounded-2xl border border-white/15 shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
