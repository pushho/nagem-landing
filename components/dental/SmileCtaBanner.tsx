import Image from "next/image";
import { assetPath } from "@/lib/paths";
import { BookAppointmentButton } from "./BookAppointmentButton";
import { WhatsAppButton } from "./WhatsAppButton";

export function SmileCtaBanner() {
  return (
    <div className="relative overflow-hidden rounded-[22px] bg-black">
      <Image
        src={assetPath("/assets/dubai-skyline-golden-dusk.webp")}
        alt=""
        fill
        sizes="(min-width: 1280px) 1100px, 100vw"
        quality={90}
        className="object-cover object-[78%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/88 to-black/20" />

      <div className="relative z-10 flex flex-col gap-6 px-6 py-8 sm:px-8 sm:py-9 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-10 lg:py-10">
        <div className="max-w-[430px]">
          <h2
            id="book-heading"
            className="font-serif text-[1.7rem] leading-[1.2] font-medium tracking-[-0.02em] text-white sm:text-[1.95rem] lg:text-[2.15rem]"
          >
            Ready for a Healthier, Brighter Smile?
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/80">
            Book the best dentist in Dubai at our affordable dental clinic in
            Al Barsha or International City today.
          </p>
        </div>

        <div
          className="hidden h-16 w-px shrink-0 bg-white/25 lg:block"
          aria-hidden="true"
        />

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
          <BookAppointmentButton
            href="#book"
            tone="light"
            className="w-full sm:w-auto"
          />
          <WhatsAppButton tone="light" className="w-full justify-center sm:w-auto" />
        </div>
      </div>
    </div>
  );
}
