import { LocationPinIcon } from "./icons";

export function HeroLocations() {
  return (
    <p className="hero-animate-up flex flex-wrap flex-col sm:flex-row items-center gap-x-3 gap-y-1.5 text-[14px] text-nagem-ink/85 [animation-delay:520ms]">
      <p className="flex items-center gap-x-2">
        <LocationPinIcon className="h-[18px] w-[18px] shrink-0 text-nagem-gold-dark" />
        <span>Dental clinic in Al Barsha 1</span>
        <span className="h-4 w-px bg-nagem-ink/30" aria-hidden="true" />
      </p>
      <p className="flex items-center gap-x-2">
        <LocationPinIcon className="h-[18px] w-[18px] shrink-0 text-nagem-gold-dark" />
        <span>Dentist in International City</span>
      </p>
    </p>
  );
}
