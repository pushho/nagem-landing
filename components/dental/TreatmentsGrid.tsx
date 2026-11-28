import { TreatmentCard } from "./TreatmentCard";
import { treatments } from "./treatments-data";

export function TreatmentsGrid() {
  return (
    <ul className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
      {treatments.map((treatment) => (
        <li key={treatment.title} className="min-w-0">
          <TreatmentCard treatment={treatment} />
        </li>
      ))}
    </ul>
  );
}
