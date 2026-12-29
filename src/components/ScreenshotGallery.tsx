"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";
import { ImageLightbox } from "./ImageLightbox";

const ACTIVE_PASTELS = [
  "#a5f3fc",
  "#fed7aa",
  "#bbf7d0",
  "#fef08a",
  "#fecdd3",
  "#ddd6fe",
  "#bae6fd",
];

export function ScreenshotGallery() {
  const { lang } = useMyDevice();
  const copy = MYDEVICE_COPY[lang].tour;
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const current = copy.items[activeIdx];
  const activePastel = ACTIVE_PASTELS[activeIdx % ACTIVE_PASTELS.length];

  return (
    <section
      id="tour"
      className="scroll-mt-20 border-b-2 border-[var(--border-color)] bg-[var(--bg-band)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="neo-sticker-sm inline-block rounded-md bg-[#ddd6fe] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#18181b]">
            {copy.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-black leading-tight tracking-tight sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        {/* Mobile: Horizontal Scrollable Pills */}
        <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-2 lg:hidden">
          {copy.items.map((item, idx) => {
            const active = idx === activeIdx;
            const bg = ACTIVE_PASTELS[idx % ACTIVE_PASTELS.length];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                style={active ? { backgroundColor: bg } : undefined}
                className={`shrink-0 rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold whitespace-nowrap transition ${
                  active
                    ? "neo-sticker text-[#18181b]"
                    : "border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                0{idx + 1}. {item.label}
              </button>
            );
          })}
        </div>

        {/* Desktop: 12-Col Split App Tour */}
        <div className="mt-5 grid grid-cols-1 gap-6 lg:mt-9 lg:grid-cols-12 lg:items-start">
          {/* Left 5 cols: Clickable Module Selector Cards */}
          <div className="hidden space-y-2 lg:col-span-5 lg:block">
            {copy.items.map((item, idx) => {
              const active = idx === activeIdx;
              const bg = ACTIVE_PASTELS[idx % ACTIVE_PASTELS.length];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  style={active ? { backgroundColor: bg } : undefined}
                  className={`w-full rounded-2xl p-3 text-left transition ${
                    active
                      ? "neo-sticker text-[#18181b]"
                      : "neo-card neo-interactive"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-black">{item.label}</span>
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-extrabold ${
                        active
                          ? "border-[#18181b] bg-white text-[#18181b]"
                          : "border-[var(--border-color)] bg-[var(--bg-subtle)] text-[var(--muted)]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <div
                    className={`mt-1 font-mono text-[11px] font-bold ${
                      active ? "text-[#18181b]/80" : "text-[var(--muted)]"
                    }`}
                  >
                    {item.short}
                  </div>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      active ? "text-[#18181b]/85" : "text-[var(--muted)]"
                    }`}
                  >
                    {item.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right 7 cols: Sticky Neo-Brutalist Screenshot Frame (no transform/overflow clip to prevent GPU tile bleed) */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <div className="neo-card-lg rounded-2xl">
              <div
                style={{ backgroundColor: activePastel }}
                className="flex items-center justify-between gap-2 rounded-t-[14px] border-b-2 border-[#18181b] px-4 py-2.5 text-[#18181b]"
              >
                <div className="flex items-center gap-2">
                  <span className="rounded-md border border-[#18181b] bg-white px-2 py-0.5 font-mono text-[10px] font-extrabold">
                    0{activeIdx + 1}
                  </span>
                  <span className="font-display text-sm font-black">{current.label}</span>
                </div>
                <span className="font-mono text-[10px] font-bold opacity-85">{current.short}</span>
              </div>

              <div className="relative rounded-b-[14px] bg-[var(--bg-subtle)] p-2.5 sm:p-3.5 lg:rounded-b-[14px] max-lg:rounded-b-none">
                <button
                  type="button"
                  onClick={() => setZoomed(true)}
                  aria-label={`${copy.zoomHint} ${current.label}`}
                  className="relative z-10 block w-full rounded-xl border-2 border-[#18181b] bg-white"
                >
                  <img
                    key={current.id}
                    src={current.src}
                    alt={current.label}
                    width={1919}
                    height={1079}
                    decoding="sync"
                    className="block h-auto w-full cursor-zoom-in rounded-[10px]"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomed(true)}
                  className="neo-btn absolute right-5 bottom-5 z-20 inline-flex items-center gap-1.5 rounded-lg bg-[#faae2b] px-3 py-1.5 font-mono text-[11px] font-extrabold text-[#18181b]"
                >
                  <Maximize2 aria-hidden="true" className="h-3.5 w-3.5" />
                  {copy.zoomHint}
                </button>
              </div>

              <div className="rounded-b-[14px] border-t-2 border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-3 lg:hidden">
                <p className="text-xs leading-relaxed text-[var(--muted)]">{current.desc}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ImageLightbox
        open={zoomed}
        src={current.src}
        alt={current.label}
        onClose={() => setZoomed(false)}
      />
    </section>
  );
}
