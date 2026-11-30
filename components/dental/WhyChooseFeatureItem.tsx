import type { WhyChooseFeature } from "./why-choose-data";

type WhyChooseFeatureItemProps = {
  feature: WhyChooseFeature;
};

export function WhyChooseFeatureItem({ feature }: WhyChooseFeatureItemProps) {
  const { Icon, title, description } = feature;

  return (
    <article className="flex gap-3.5 px-1 py-1 sm:gap-4">
      <Icon className="mt-0.5 h-8 w-8 shrink-0 text-nagem-gold" />
      <div className="min-w-0">
        <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-nagem-ink">
          {title}
        </h3>
        <p className="mt-1.5 whitespace-pre-line text-[13px] leading-relaxed text-nagem-muted">
          {description}
        </p>
      </div>
    </article>
  );
}
