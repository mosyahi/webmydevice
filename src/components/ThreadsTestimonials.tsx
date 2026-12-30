"use client";

import {
  MYDEVICE_COPY,
  THREADS_TESTIMONIALS,
  type Lang,
  type ThreadsComment,
} from "@/lib/i18n";
import { useMyDevice } from "./MyDeviceProvider";

function ThreadsIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M19 12c0 4.4-3.1 7.5-7 7.5-4.4 0-7.5-3.2-7.5-7.5S7.6 4.5 12 4.5c3.5 0 6.2 1.9 7 4.7" />
      <path d="M15.6 11.8c0 2.5-1.4 4.1-3.4 4.1-1.6 0-2.7-1-2.7-2.4 0-1.6 1.3-2.5 3.4-2.5 1 0 1.9.2 2.7.6" />
      <path d="M15.6 11.8V13c0 1.5.7 2.4 1.8 2.4 1 0 1.6-.9 1.6-3.4" />
    </svg>
  );
}

function getInitial(handle: string): string {
  const clean = handle.replace(/^@/, "");
  return (clean[0] || "U").toUpperCase();
}

function ThreadMarqueeCard({
  comment,
  lang,
  sourceBadge,
  compact = false,
  ariaHidden = false,
}: {
  comment: ThreadsComment;
  lang: Lang;
  sourceBadge: string;
  compact?: boolean;
  ariaHidden?: boolean;
}) {
  return (
    <article
      aria-hidden={ariaHidden || undefined}
      className={`neo-card neo-interactive flex shrink-0 flex-col justify-between rounded-2xl ${
        compact
          ? "w-[260px] px-4 py-3.5 sm:w-[295px]"
          : "w-[330px] p-4 sm:w-[385px]"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <div
              style={{ backgroundColor: comment.avatarBg }}
              className={`flex shrink-0 items-center justify-center rounded-full border-2 border-[#18181b] font-display font-black text-[#18181b] ${
                compact ? "h-8 w-8 text-xs" : "h-9 w-9 text-sm"
              }`}
            >
              {getInitial(comment.handle)}
            </div>
            <div className="min-w-0">
              <div className="truncate font-mono text-xs font-extrabold">
                {comment.handle}
              </div>
              <div className="font-mono text-[10px] font-bold text-[var(--muted)]">
                {sourceBadge}
              </div>
            </div>
          </div>

          <span
            aria-label={ariaHidden ? undefined : sourceBadge}
            title={sourceBadge}
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--border-color)] bg-[var(--bg-subtle)] text-[var(--muted)]"
          >
            <ThreadsIcon className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className={`flex gap-2.5 pl-3.5 ${compact ? "mt-2.5" : "mt-3"}`}>
          <div
            aria-hidden="true"
            className="w-0.5 shrink-0 rounded-full bg-[var(--border-color)]/25"
          />
          <p
            className={`leading-relaxed text-[var(--muted)] ${
              compact ? "text-xs sm:text-[13px]" : "text-xs sm:text-[13px]"
            }`}
          >
            &ldquo;{comment.quote}&rdquo;
          </p>
        </div>
      </div>

      {(comment.highlightMetric || comment.tag) && (
        <div
          className={`flex flex-wrap items-center gap-1.5 border-t border-[var(--border-color)]/20 ${
            compact ? "mt-2.5 pt-2" : "mt-3 pt-2.5"
          }`}
        >
          {comment.highlightMetric && (
            <span className="rounded-md border-2 border-[#18181b] bg-[#faae2b] px-2 py-0.5 font-mono text-[10px] font-black text-[#18181b]">
              {comment.highlightMetric[lang]}
            </span>
          )}
          {comment.tag && (
            <span
              style={{ backgroundColor: comment.avatarBg }}
              className="rounded-md border border-[#18181b] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#18181b]"
            >
              {comment.tag[lang]}
            </span>
          )}
        </div>
      )}
    </article>
  );
}

export function ThreadsTestimonials() {
  const { lang } = useMyDevice();
  const copy = MYDEVICE_COPY[lang].reviews;

  // Group purely by comment length so cards within each row stay naturally uniform
  const fullerComments = THREADS_TESTIMONIALS.filter(
    (c) => c.quote.length >= 43
  );
  const shortComments = THREADS_TESTIMONIALS.filter((c) => c.quote.length < 43);

  return (
    <section
      id="reviews"
      className="scroll-mt-20 border-b-2 border-[var(--border-color)] bg-[var(--bg-page)] py-14 sm:py-20"
    >
      {/* Header inside container */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="neo-sticker-sm inline-flex items-center gap-1.5 rounded-md bg-[#bbf7d0] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#18181b]">
              <ThreadsIcon className="h-3.5 w-3.5" />
              {copy.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-4xl">
              {copy.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {copy.subtitle}
            </p>
            <p className="mt-1.5 font-mono text-[11px] font-bold text-[var(--muted)]">
              {copy.privacyNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="neo-sticker-sm rounded-lg bg-[#faae2b] px-3 py-1.5 font-mono text-xs font-black text-[#18181b]">
              {copy.countBadge}
            </span>
            <span className="rounded-lg border-2 border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-[11px] font-bold text-[var(--muted)]">
              {copy.pauseHint}
            </span>
          </div>
        </div>
      </div>

      {/* Full-bleed 2-Row Opposing Marquee (Row 1 -> Right, Row 2 <- Left) */}
      <div className="mt-8 space-y-4 overflow-hidden py-2">
        <div className="flex w-max animate-neo-marquee-right items-stretch gap-4 px-2">
          {fullerComments.map((comment) => (
            <ThreadMarqueeCard
              key={`r1a-${comment.id}`}
              comment={comment}
              lang={lang}
              sourceBadge={copy.sourceBadge}
            />
          ))}
          {fullerComments.map((comment) => (
            <ThreadMarqueeCard
              key={`r1b-${comment.id}`}
              comment={comment}
              lang={lang}
              sourceBadge={copy.sourceBadge}
              ariaHidden
            />
          ))}
        </div>

        <div className="flex w-max animate-neo-marquee-left items-stretch gap-4 px-2">
          {shortComments.map((comment) => (
            <ThreadMarqueeCard
              key={`r2a-${comment.id}`}
              comment={comment}
              lang={lang}
              sourceBadge={copy.sourceBadge}
              compact
            />
          ))}
          {shortComments.map((comment) => (
            <ThreadMarqueeCard
              key={`r2b-${comment.id}`}
              comment={comment}
              lang={lang}
              sourceBadge={copy.sourceBadge}
              compact
              ariaHidden
            />
          ))}
        </div>
      </div>
    </section>
  );
}
