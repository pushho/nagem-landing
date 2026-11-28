import { WhatsAppIcon } from "./icons";

type WhatsAppButtonProps = {
  href?: string;
  className?: string;
  tone?: "gold" | "light";
};

export function WhatsAppButton({
  href = "https://wa.me/971506666666",
  className = "",
  tone = "gold",
}: WhatsAppButtonProps) {
  const toneClasses =
    tone === "light"
      ? "border-white/85 bg-transparent text-white hover:bg-white/10"
      : "border-nagem-gold bg-white/70 text-nagem-ink hover:bg-white";

  const iconClass =
    tone === "light"
      ? "h-[18px] w-[18px] text-white"
      : "h-[18px] w-[18px] text-nagem-gold-dark";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-[10px] border px-6 py-3.5 text-[15px] font-medium transition duration-300 hover:-translate-y-0.5 ${toneClasses} ${className}`}
    >
      <WhatsAppIcon className={iconClass} />
      WhatsApp Us
    </a>
  );
}
