import { BookAppointmentButton } from "./BookAppointmentButton";

export function FooterHours() {
  return (
    <div>
      <h3 className="text-[12px] font-semibold tracking-[0.16em] text-nagem-gold-dark uppercase">
        Hours
      </h3>
      <ul className="mt-4 space-y-2 text-[14px] text-nagem-ink/80">
        <li className="flex justify-between gap-4">
          <span>Mon – Sat</span>
          <span className="text-nagem-muted">09:00 – 21:00</span>
        </li>
        <li className="flex justify-between gap-4">
          <span>Sunday</span>
          <span className="text-nagem-muted">Closed</span>
        </li>
      </ul>
      <div className="mt-5">
        <BookAppointmentButton size="sm" href="#book" />
      </div>
    </div>
  );
}
