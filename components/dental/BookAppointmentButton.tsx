import { CalendarIcon } from "./icons";

type BookAppointmentButtonProps = {
  href?: string;
  className?: string;
  size?: "sm" | "md";
  tone?: "ink" | "light";
};

export function BookAppointmentButton({
  href = "#book",
  className = "",
  size = "md",
  tone = "ink",
}: BookAppointmentButtonProps) {
  const sizeClasses =
    size === "sm"
      ? "gap-2 px-4 py-2.5 text-sm"
      : "gap-2.5 px-6 py-3.5 text-[15px]";

  const toneClasses =
    tone === "light"
      ? "bg-nagem-gold text-white shadow-none hover:bg-[#c4922e] hover:text-white hover:shadow-none"
      : "bg-nagem-gold text-black shadow-[0_8px_24px_rgba(214,164,67,0.28)] hover:bg-[#c4922e] hover:shadow-[0_12px_28px_rgba(214,164,67,0.38)]";

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-[10px] font-medium transition duration-300 hover:-translate-y-0.5 ${toneClasses} ${sizeClasses} ${className}`}
    >
      <CalendarIcon className={size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]"} />
      Book Appointment
    </a>
  );
}
