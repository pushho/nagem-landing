import { BookAppointmentButton } from "./BookAppointmentButton";
import { PhoneIcon } from "./icons";

export function NavActions() {
  return (
    <div className="flex shrink-0 items-center gap-2 sm:gap-6">
      <a
        href="tel:+97143500350"
        className="hidden items-center gap-2.5 whitespace-nowrap text-[15px] font-medium text-nagem-ink transition hover:text-nagem-gold-dark xl:inline-flex"
      >
        <PhoneIcon className="h-[18px] w-[18px] shrink-0" />
        +971 4 350 0350
      </a>
      <BookAppointmentButton size="sm" className="hidden sm:inline-flex" />
    </div>
  );
}
