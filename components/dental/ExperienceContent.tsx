import { CheckCircleIcon } from "./icons";

const points = [
  "Personalized treatment plans",
  "A focus on long-term oral health",
  "Gentle and comfortable care",
] as const;

export function ExperienceContent() {
  return (
    <div className="flex h-full flex-col justify-center px-5 py-10 sm:px-8 lg:px-10 lg:py-14 xl:px-14">
      <p className="text-[11px] font-semibold tracking-[0.22em] text-nagem-gold uppercase sm:text-[12px]">
        The Nagem Experience
      </p>

      <h2
        id="experience-heading"
        className="mt-3 font-serif text-[1.85rem] leading-[1.18] font-medium tracking-[-0.02em] text-nagem-ink sm:text-[2.15rem] lg:text-[2.3rem]"
      >
        Comfort, Care and Results You Can Trust
      </h2>

      <p className="mt-4 max-w-[380px] text-[15px] leading-relaxed text-nagem-muted">
        A modern dental clinic near Al Barsha and International City, designed
        for a relaxed, positive visit with a trusted dentist in Dubai.
      </p>

      <ul className="mt-7 space-y-3.5">
        {points.map((point) => (
          <li key={point} className="flex items-center gap-3">
            <CheckCircleIcon className="h-[22px] w-[22px] shrink-0 text-nagem-gold" />
            <span className="text-[14.5px] text-nagem-ink">{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
