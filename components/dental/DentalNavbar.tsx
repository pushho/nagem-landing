import Image from "next/image";
import { NavActions } from "./NavActions";
import { NavLinks } from "./NavLinks";

export function DentalNavbar() {
  return (
    <header className="relative z-30 bg-nagem-ivory">
      <div className="mx-auto flex h-[84px] max-w-[1360px] items-center justify-between gap-6 px-5 md:px-8 lg:px-14 xl:px-[72px]">
        {/* <NavLogo /> */}
        <Image src="/nagem-logo.png" alt="Nagem Clinic" width={100} height={100} className="w-auto h-[40px] bg-nagem-gold/80 rounded-lg" />
        <NavLinks />
        <NavActions />
      </div>
    </header>
  );
}
