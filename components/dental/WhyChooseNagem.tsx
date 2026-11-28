import { WhyChooseFeatures } from "./WhyChooseFeatures";
import { WhyChooseTitle } from "./WhyChooseTitle";

export function WhyChooseNagem() {
  return (
    <section
      id="why-choose"
      aria-labelledby="why-choose-heading"
      className="bg-[#f6f1e8]"
    >
      <div className="mx-auto flex flex-col lg:flex-row lg:items-stretch">
        <div className="shrink-0 lg:w-[36%] xl:w-[34%]">
          <WhyChooseTitle />
        </div>
        <div className="flex flex-1 items-center px-5 pb-8 pt-2 sm:px-6 lg:px-2 lg:py-7 xl:pr-8 xl:pl-2">
          <WhyChooseFeatures />
        </div>
      </div>
    </section>
  );
}
