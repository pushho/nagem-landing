import { LocationPinIcon, PhoneIcon } from "./icons";

export function FooterContact() {
  return (
    <div>
      <h3 className="text-[12px] font-semibold tracking-[0.16em] text-nagem-gold-dark uppercase">
        Contact
      </h3>
      <ul className="mt-4 space-y-3.5">
        <li>
          <a
            href="tel:+97143500350"
            className="inline-flex items-center gap-2.5 text-[14px] text-nagem-ink/80 transition hover:text-nagem-gold-dark"
          >
            <PhoneIcon className="h-4 w-4 shrink-0 text-nagem-gold" />
            +971 4 350 0350
          </a>
        </li>
        <li className="flex items-start gap-2.5 text-[14px] text-nagem-ink/80">
          <LocationPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-nagem-gold" />
          <span>
            Dental clinic in Al Barsha 1
            <span className="mt-0.5 block text-[13px] text-nagem-muted">
              Best dentist in Al Barsha, Dubai
            </span>
          </span>
        </li>
        <li className="flex items-start gap-2.5 text-[14px] text-nagem-ink/80">
          <LocationPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-nagem-gold" />
          <span>
            Dentist in International City
            <span className="mt-0.5 block text-[13px] text-nagem-muted">
              International City, Dubai
            </span>
          </span>
        </li>
      </ul>
    </div>
  );
}
