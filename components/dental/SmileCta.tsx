import { ClinicLocations } from "./ClinicLocations";
import { SmileCtaBanner } from "./SmileCtaBanner";

export function SmileCta() {
  return (
    <section
      aria-labelledby="book-heading"
      className="bg-white px-5 pb-14 md:px-8 lg:px-14 lg:pb-16 xl:px-[100px]"
    >
      <div className="mx-auto">
        <SmileCtaBanner />
        <ClinicLocations />
      </div>
    </section>
  );
}
