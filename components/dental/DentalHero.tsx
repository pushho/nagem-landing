import { HeroContent } from "./HeroContent";
import { HeroMedia } from "./HeroMedia";

export function DentalHero() {
  return (
    <section
      aria-label="Nagem Clinic dental care"
      className="relative overflow-hidden bg-[linear-gradient(110deg,var(--nagem-ivory)_0%,var(--nagem-ivory)_30%,var(--nagem-cream)_100%)]"
    >
      <HeroMedia />

      <div className="relative z-20 mx-auto flex items-center px-5 py-2 md:px-8 lg:min-h-[740px] lg:px-14 lg:py-8 xl:px-[100px]">
        <HeroContent />
      </div>
    </section>
  );
}
