import Link from "next/link";
import { LogoMark } from "./icons";

export function NavLogo() {
  return (
    <Link
      href="/"
      className="flex shrink-0 items-center gap-2 text-nagem-ink transition hover:opacity-90"
      aria-label="Nagem Clinic home"
    >
      <LogoMark className="h-10 w-6 text-nagem-gold" />
      <span className="flex flex-col items-center leading-none">
        <span className="font-serif text-[30px] tracking-[0.02em]">NAGEM</span>
        <span className="mt-1 text-[9px] font-medium tracking-[0.42em] pl-[0.42em]">
          CLINIC
        </span>
      </span>
    </Link>
  );
}
