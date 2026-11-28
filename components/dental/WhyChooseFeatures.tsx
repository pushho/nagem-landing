import { WhyChooseFeatureItem } from "./WhyChooseFeatureItem";
import { whyChooseFeatures } from "./why-choose-data";

export function WhyChooseFeatures() {
  return (
    <ul className="grid flex-1 grid-cols-1 gap-6 py-7 sm:grid-cols-3 sm:gap-0 sm:py-0 lg:items-center">
      {whyChooseFeatures.map((feature, index) => (
        <li
          key={feature.title}
          className={`px-1 sm:px-5 lg:px-6 xl:px-8 ${
            index > 0
              ? "sm:border-l sm:border-nagem-line"
              : ""
          }`}
        >
          <WhyChooseFeatureItem feature={feature} />
        </li>
      ))}
    </ul>
  );
}
