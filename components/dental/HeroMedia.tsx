import Image from "next/image";
import { assetPath } from "@/lib/paths";

const FRAME_PATH =
  "M330 0 H1000 V640 C905 800 790 905 640 945 C500 982 270 992 70 1000 C75 520 220 120 330 0 Z";

const FRAME_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="none"><path d="${FRAME_PATH}" fill="#000"/></svg>`,
)}")`;

export function HeroMedia() {
  return (
    <>
      <div className="hero-animate-in pointer-events-none absolute inset-y-0 right-0 left-[36%] z-0 hidden lg:block [animation-delay:120ms]">
        <div
          className="absolute inset-0"
          style={{
            maskImage: FRAME_MASK,
            WebkitMaskImage: FRAME_MASK,
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
          }}
        >
          <Image
            src={assetPath("/dental-hero.webp")}
            alt="Dentist consulting with a patient in a modern Nagem Clinic treatment room"
            fill
            priority
            sizes="64vw"
            className="object-cover object-[68%_center]"
          />
          <div className="absolute inset-y-0 left-0 w-[30%] bg-gradient-to-r from-nagem-ivory/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-nagem-cream/90 to-transparent" />
        </div>

        <svg
          className="absolute inset-0 h-full w-full overflow-visible"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hero-arc-left" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--nagem-gold)" stopOpacity="0.9" />
              <stop offset="0.75" stopColor="var(--nagem-gold)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="hero-arc-bottom" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="var(--nagem-gold)" stopOpacity="0.95" />
              <stop offset="1" stopColor="var(--nagem-gold)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            className="hero-animate-arc"
            d="M330 0 C220 120 75 520 70 1000"
            stroke="url(#hero-arc-left)"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="hero-animate-arc"
            d="M1000 640 C905 800 790 905 640 945 C560 966 480 978 400 986"
            stroke="url(#hero-arc-bottom)"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="hero-animate-in relative h-[300px] w-full overflow-hidden sm:h-[380px] lg:hidden [animation-delay:120ms]">
        <Image
          src={assetPath("/dental-hero.webp")}
          alt="Dentist consulting with a patient in a modern Nagem Clinic treatment room"
          fill
          priority
          sizes="(min-width: 1024px) 0px, 100vw"
          className="object-cover object-[72%_center]"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-nagem-cream to-transparent" />
      </div>
    </>
  );
}
