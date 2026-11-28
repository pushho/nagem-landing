import { BookAppointmentButton } from "./BookAppointmentButton";
import { WhatsAppButton } from "./WhatsAppButton";

export function HeroActions() {
  return (
    <div className="hero-animate-up flex flex-wrap items-center gap-5 [animation-delay:360ms]">
      <BookAppointmentButton className="min-w-[236px]" />
      <WhatsAppButton className="min-w-[194px]" />
    </div>
  );
}
