"use client";

import { motion } from "framer-motion";
import { Activity, HardDrive, ShieldCheck, Sparkles } from "lucide-react";
import { MYDEVICE_COPY } from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";

const ICONS = [Activity, Sparkles, HardDrive, ShieldCheck];
const PASTELS = ["#fed7aa", "#82e4d8", "#ddd6fe", "#bbf7d0"];

export function FeaturesBento() {
  const { lang } = useMyDevice();
  const copy = MYDEVICE_COPY[lang].pillars;

  return (
    <section id="architecture" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="max-w-2xl">
        <span className="neo-sticker-sm inline-block rounded-md bg-[#82e4d8] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#18181b]">
          {copy.eyebrow}
        </span>
        <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl">
          {copy.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          {copy.subtitle}
        </p>
      </div>

      {/* Asymmetric 4-Pillar Saweria Neo-Brutalist Bento */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12">
        {copy.items.map((item, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          const pastel = PASTELS[idx % PASTELS.length];
          const spanClass = item.wide ? "md:col-span-7" : "md:col-span-5";

          return (
            <motion.article
              key={item.tag}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`neo-card neo-interactive flex flex-col justify-between rounded-2xl p-5 ${spanClass}`}
            >
              <div>
                {/* Pastel Saweria Header Strip */}
                <div
                  style={{ backgroundColor: pastel }}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[#18181b] px-3.5 py-2.5 text-[#18181b]"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#18181b] bg-white">
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </div>
                    <span className="font-mono text-xs font-extrabold tracking-wider">
                      {item.tag}
                    </span>
                  </div>
                  <span className="rounded-md border border-[#18181b] bg-white px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-[#18181b]">
                    {item.metric}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-black tracking-tight sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
                  {item.desc}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
