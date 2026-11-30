import { HeroContent } from "./HeroContent";
import { HeroMedia } from "./HeroMedia";
import { HeroOffers } from "./HeroOffers";

export function DentalHero() {
  return (
    <section
      aria-label="Nagem Clinic dental care"
      className="relative flex flex-col order-1 overflow-hidden bg-[linear-gradient(110deg,var(--nagem-ivory)_0%,var(--nagem-ivory)_30%,var(--nagem-cream)_100%)] lg:block"
    >
      <HeroMedia />

      <div className="relative z-20 order-3 mx-auto flex w-full items-center px-5 py-2 md:px-8 lg:min-h-[620px] lg:px-14 lg:py-4 xl:px-[100px]">
        <HeroContent />
      </div>

      <div className="relative z-20 order-2 -mt-10 px-5 md:px-8 lg:mt-0 lg:px-14 lg:pb-9 xl:px-[100px]">
        <HeroOffers />
      </div>
    </section>
  );
}
