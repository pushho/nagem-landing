import { ExploreTreatmentsButton } from "./ExploreTreatmentsButton";
import { TreatmentsGrid } from "./TreatmentsGrid";
import { TreatmentsHeader } from "./TreatmentsHeader";

export function DentalTreatments() {
  return (
    <section
      id="treatments"
      aria-labelledby="treatments-heading"
      className="relative bg-[#faf7f2] px-5 py-16 md:px-8 lg:px-14 lg:py-[72px] xl:px-[100px]"
    >
      <div className="mx-auto">
        <TreatmentsHeader />
        <TreatmentsGrid />
        <div className="mt-11 flex justify-center lg:mt-12">
          <ExploreTreatmentsButton />
        </div>
      </div>
    </section>
  );
}
