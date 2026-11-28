"use client";

import { useEffect, useState } from "react";
import { BookAppointmentButton } from "./BookAppointmentButton";
import { CloseIcon, MenuIcon, PhoneIcon } from "./icons";
import { primaryNavLinks } from "./nav-links";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-nagem-line bg-white text-nagem-ink"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? (
          <CloseIcon className="h-5 w-5" />
        ) : (
          <MenuIcon className="h-5 w-5" />
        )}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>

      {open ? (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-nagem-line bg-nagem-ivory px-4 py-4 sm:top-[84px] sm:px-8"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {primaryNavLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="border-b border-nagem-line py-3.5 text-[16px] text-nagem-ink transition hover:text-nagem-gold-dark"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="tel:+97143500350"
            className="mt-4 inline-flex items-center gap-2.5 text-[15px] font-medium text-nagem-ink"
            onClick={() => setOpen(false)}
          >
            <PhoneIcon className="h-[18px] w-[18px]" />
            +971 4 350 0350
          </a>
          <div className="mt-4">
            <BookAppointmentButton size="sm" className="w-full" />
          </div>
        </div>
      ) : null}
    </div>
  );
}
