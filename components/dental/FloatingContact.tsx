"use client";

import { useEffect, useId, useRef, useState } from "react";
import { clinicPhone, clinicWhatsApp } from "./contact";
import { PhoneIcon, StarIcon, WhatsAppIcon } from "./icons";
import { googleReviewsMeta, reviews } from "./reviews-data";

const RATING = googleReviewsMeta.rating;
const REVIEW_COUNT = googleReviewsMeta.total;

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 0 0 1 12c0 1.77.42 3.45 1.18 4.93l2.85-2.22.81-.62Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
      />
    </svg>
  );
}

function Stars({ score, className }: { score: number; className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, index) => (
        <StarIcon
          key={index}
          className={`${className ?? "h-3.5 w-3.5"} ${
            index < Math.round(score) ? "text-nagem-gold" : "text-nagem-line"
          }`}
        />
      ))}
    </span>
  );
}

function ReviewsBadge() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastPointerType = useRef<string | null>(null);
  const panelId = useId();

  function cancelClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }

  function openPanel() {
    cancelClose();
    setOpen(true);
  }

  function scheduleClose() {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  }

  useEffect(() => cancelClose, []);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    function onPointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-6 left-4 z-50 print:hidden md:left-6"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") openPanel();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") scheduleClose();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div
        id={panelId}
        role="dialog"
        aria-label="Patient reviews"
        inert={!open}
        className={`absolute bottom-full left-0 origin-bottom-left pb-3 transition duration-200 ease-out ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible translate-y-2 scale-[0.98] opacity-0"
        }`}
      >
        <div className="w-[min(24rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-nagem-line bg-white shadow-[0_20px_50px_rgba(92,70,28,0.16)]">
          <div className="flex items-center gap-4 border-b border-nagem-line bg-[linear-gradient(135deg,var(--nagem-cream)_0%,#fff_55%)] px-5 py-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_4px_14px_rgba(92,70,28,0.12)]">
              <GoogleIcon className="size-6" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-nagem-muted uppercase">
                Google reviews
              </p>
              <div className="mt-1 flex items-center gap-2.5">
                <span className="text-2xl leading-none font-bold text-nagem-ink tabular-nums">
                  {RATING.toFixed(1)}
                </span>
                <Stars score={RATING} className="size-4" />
              </div>
            </div>
            <p className="text-right text-xs leading-snug text-nagem-muted">
              <span className="block text-base font-bold text-nagem-ink tabular-nums">
                {REVIEW_COUNT}
              </span>
              reviews
            </p>
          </div>

          <ul className="max-h-[min(24rem,55vh)] divide-y divide-nagem-line overflow-y-auto overscroll-contain">
            {reviews.map((item) => (
              <li key={item.name} className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <span
                    className="flex size-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold tracking-wide text-white"
                    style={{ backgroundColor: item.accent }}
                    aria-hidden="true"
                  >
                    {item.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-nagem-ink">
                      {item.name}
                    </p>
                    <Stars
                      score={item.rating ?? 5}
                      className="mt-1 size-3"
                    />
                  </div>
                </div>
                <p className="mt-2.5 line-clamp-4 text-sm leading-relaxed text-nagem-ink/85">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </li>
            ))}
          </ul>

          <a
            href={googleReviewsMeta.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border-t border-nagem-line px-5 py-3 text-sm font-semibold text-nagem-gold-dark transition hover:bg-nagem-cream"
            onClick={() => setOpen(false)}
          >
            See all reviews on Google
          </a>
        </div>
      </div>

      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onPointerDown={(event) => {
          lastPointerType.current = event.pointerType;
        }}
        onClick={() => {
          if (lastPointerType.current === "mouse") openPanel();
          else setOpen((value) => !value);
          lastPointerType.current = null;
        }}
        className={`group flex items-center gap-3 rounded-2xl border bg-white/95 py-2 pr-3 pl-2 text-left shadow-[0_10px_28px_rgba(92,70,28,0.14)] backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-nagem-gold/50 hover:shadow-[0_14px_34px_rgba(92,70,28,0.18)] sm:gap-3.5 sm:py-2.5 sm:pl-2.5 ${
          open ? "border-nagem-gold/50" : "border-nagem-line"
        }`}
      >
        <span className="sr-only">
          Rated {RATING.toFixed(1)} out of 5 from {REVIEW_COUNT} reviews. Show
          reviews.
        </span>
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white sm:size-10"
        >
          <GoogleIcon className="size-5 sm:size-6" />
        </span>
        <span aria-hidden="true" className="flex flex-col justify-center">
          <span className="flex items-center gap-2">
            <span className="text-lg leading-none font-bold text-nagem-ink tabular-nums sm:text-xl">
              {RATING.toFixed(1)}
            </span>
            <Stars score={RATING} className="size-3.5 sm:size-4" />
          </span>
          <span className="mt-1 text-[10px] font-semibold tracking-[0.16em] text-nagem-muted uppercase">
            {REVIEW_COUNT.toLocaleString()} Google reviews
          </span>
        </span>
      </button>
    </div>
  );
}

export function FloatingContact() {
  return (
    <>
      <ReviewsBadge />

      <div
        className="fixed right-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 flex flex-col gap-3 print:hidden sm:right-6 sm:bottom-6"
        role="complementary"
        aria-label="Quick contact"
      >
        <a
          href={clinicPhone.href}
          className="group relative flex size-12 items-center justify-center rounded-full bg-nagem-gold text-nagem-ink shadow-[0_10px_28px_rgba(214,164,67,0.38)] transition hover:scale-105 hover:bg-[#c4922e] active:scale-95 sm:size-14"
          aria-label={`Call ${clinicPhone.display}`}
        >
          <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-nagem-line bg-white px-3 py-1.5 text-xs font-semibold tracking-wide text-nagem-ink opacity-0 shadow-[0_8px_24px_rgba(92,70,28,0.12)] transition group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
            Call us
          </span>
          <PhoneIcon className="size-5" />
        </a>

        <a
          href={clinicWhatsApp.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex size-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.38)] transition hover:scale-105 hover:bg-[#20bd5a] active:scale-95 sm:size-14"
          aria-label="Chat on WhatsApp"
        >
          <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-nagem-line bg-white px-3 py-1.5 text-xs font-semibold tracking-wide text-nagem-ink opacity-0 shadow-[0_8px_24px_rgba(92,70,28,0.12)] transition group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
            WhatsApp
          </span>
          <WhatsAppIcon className="size-6" />
        </a>
      </div>
    </>
  );
}
