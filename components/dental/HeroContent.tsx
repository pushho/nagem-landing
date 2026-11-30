import { HeroLeadForm } from "./HeroLeadForm";
import { HeroLocations } from "./HeroLocations";

export function HeroContent() {
  return (
    <div className="w-full max-w-[520px] py-8 lg:py-6">
      <div className="hero-animate-up mb-4 flex items-center gap-4 [animation-delay:80ms]">
        <p className="text-[12px] font-medium tracking-[0.26em] text-nagem-gold-dark uppercase">
          Dental Care in Dubai
        </p>
        <span className="h-px w-16 bg-nagem-gold" aria-hidden="true" />
      </div>

      <h1 className="hero-animate-up font-serif text-[2.45rem] leading-[1.08] font-normal tracking-[-0.015em] text-nagem-ink sm:text-[3rem] xl:text-[3.35rem] [animation-delay:160ms]">
        Healthy Teeth.
        <br />
        Confident Smiles.
      </h1>

      <p className="hero-animate-up mt-4 max-w-[460px] text-[15.5px] leading-[1.55] text-nagem-muted xl:text-[16.5px] [animation-delay:260ms]">
        From routine cleaning to advanced dental services in Dubai, experience
        personalized care at our dental clinic in Al Barsha and International
        City.
      </p>

      <div className="mt-6">
        <HeroLeadForm />
      </div>

      <div className="mt-5">
        <HeroLocations />
      </div>
    </div>
  );
}
