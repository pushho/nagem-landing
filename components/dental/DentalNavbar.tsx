import { NavActions } from "./NavActions";
import { NavLinks } from "./NavLinks";
import { NavLogo } from "./NavLogo";

export function DentalNavbar() {
  return (
    <header className="relative z-30 bg-nagem-ivory">
      <div className="mx-auto flex h-[84px] max-w-[1360px] items-center justify-between gap-6 px-5 md:px-8 lg:px-14 xl:px-[72px]">
        <NavLogo />
        <NavLinks />
        <NavActions />
      </div>
    </header>
  );
}
