import { LocationPinIcon } from "./icons";

export function HeroLocations() {
  return (
    <p className="hero-animate-up flex items-center gap-3 text-[15px] text-nagem-ink/85 [animation-delay:520ms]">
      <LocationPinIcon className="h-[18px] w-[18px] shrink-0 text-nagem-gold-dark" />
      <span>Al Barsha 1</span>
      <span className="h-4 w-px bg-nagem-ink/30" aria-hidden="true" />
      <span>International City</span>
    </p>
  );
}
