import { ExperienceContent } from "./ExperienceContent";
import { ExperienceMedia } from "./ExperienceMedia";

export function NagemExperience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="overflow-hidden bg-white"
    >
      <div className="mx-auto grid lg:grid-cols-2 lg:items-stretch">
        <ExperienceMedia />
        <ExperienceContent />
      </div>
    </section>
  );
}
