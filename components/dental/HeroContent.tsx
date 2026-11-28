import { HeroActions } from "./HeroActions";
import { HeroLocations } from "./HeroLocations";

export function HeroContent() {
  return (
    <div className="w-full max-w-[540px] py-10 lg:py-0">
      <div className="hero-animate-up mb-6 flex items-center gap-4 [animation-delay:80ms]">
        <p className="text-[12px] font-medium tracking-[0.26em] text-nagem-gold-dark uppercase">
          Dental Care in Dubai
        </p>
        <span className="h-px w-16 bg-nagem-gold" aria-hidden="true" />
      </div>

      <h1 className="hero-animate-up font-serif text-[2.6rem] leading-[1.08] font-normal tracking-[-0.015em] text-nagem-ink sm:text-[3.2rem] xl:text-[3.6rem] [animation-delay:160ms]">
        Healthy Teeth.
        <br />
        Confident Smiles.
      </h1>

      <p className="hero-animate-up mt-5 max-w-[470px] text-[16px] leading-[1.55] text-nagem-muted xl:text-[17px] [animation-delay:260ms]">
        From routine cleaning to advanced dental treatments, experience
        personalized care at Nagem Clinic.
      </p>

      <div className="mt-7">
        <HeroActions />
      </div>

      <div className="mt-6">
        <HeroLocations />
      </div>
    </div>
  );
}
