import { LocationPinIcon } from "./icons";

const locations = [
  {
    title: "Our Dubai Locations",
    subtitle: "Dental clinic near me",
  },
  {
    title: "Dental Clinic in Al Barsha",
    subtitle: "Best dentist in Al Barsha, Dubai",
  },
  {
    title: "Dentist in International City",
    subtitle: "International City, Dubai",
  },
] as const;

export function ClinicLocations() {
  return (
    <div
      id="locations"
      className="mt-8 grid grid-cols-1 gap-5 sm:mt-9 sm:grid-cols-3 sm:items-center sm:gap-0"
    >
      {locations.map((location, index) => (
        <div
          key={location.title}
          className={`flex items-start gap-2.5 px-1 sm:px-7 ${
            index > 0 ? "sm:border-l sm:border-nagem-line" : "sm:pl-1"
          }`}
        >
          <LocationPinIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-nagem-gold" />
          <div>
            <p className="text-[14.5px] leading-snug font-semibold text-nagem-ink">
              {location.title}
            </p>
            {location.subtitle ? (
              <p className="mt-1 text-[12.5px] leading-snug text-nagem-muted">
                {location.subtitle}
              </p>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}
