import { HeroContent } from "./HeroContent";
import { HeroMedia } from "./HeroMedia";

export function DentalHero() {
  return (
    <section
      aria-label="Nagem Clinic dental care"
      className="relative overflow-hidden bg-[linear-gradient(110deg,var(--nagem-ivory)_0%,var(--nagem-ivory)_30%,var(--nagem-cream)_100%)] lg:h-[clamp(500px,36vw,560px)]"
    >
      <HeroMedia />

      <div className="relative z-20 mx-auto flex h-full items-center px-5 md:px-8 lg:px-14 xl:px-[100px]">
        <HeroContent />
      </div>
    </section>
  );
}
