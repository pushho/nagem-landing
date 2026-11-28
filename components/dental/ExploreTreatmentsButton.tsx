import { ArrowRightIcon } from "./icons";

type ExploreTreatmentsButtonProps = {
  href?: string;
};

export function ExploreTreatmentsButton({
  href = "#treatments",
}: ExploreTreatmentsButtonProps) {
  return (
    <a
      href={href}
      className="inline-flex max-w-full items-center justify-center gap-2.5 rounded-full border border-nagem-gold bg-transparent px-5 py-3.5 text-center text-[14px] font-semibold text-nagem-ink transition duration-300 hover:-translate-y-0.5 hover:bg-white sm:px-7"
    >
      Explore All Dental Treatments
      <ArrowRightIcon className="h-4 w-4 text-nagem-gold-dark" />
    </a>
  );
}
