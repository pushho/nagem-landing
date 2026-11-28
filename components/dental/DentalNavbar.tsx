import { HeaderLogo } from "./HeaderLogo";
import { MobileNav } from "./MobileNav";
import { NavActions } from "./NavActions";
import { NavLinks } from "./NavLinks";

export function DentalNavbar() {
  return (
    <header className="sticky top-0 z-30 bg-nagem-ivory">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-3 px-4 sm:h-[84px] sm:gap-6 sm:px-5 md:px-8 lg:px-14 xl:px-[72px]">
        <HeaderLogo />
        <NavLinks />
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <NavActions />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
