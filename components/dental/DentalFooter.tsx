import { FooterBottom } from "./FooterBottom";
import { FooterBrand } from "./FooterBrand";
import { FooterContact } from "./FooterContact";
import { FooterHours } from "./FooterHours";
import { FooterNav } from "./FooterNav";

export function DentalFooter() {
  return (
    <footer className="border-t border-nagem-line bg-[#f7f3eb] px-5 pt-12 pb-8 md:px-8 lg:px-14 lg:pt-14 lg:pb-10 xl:px-[100px]">
      <div className="mx-auto">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.85fr_1.1fr_0.95fr] lg:gap-8">
          <FooterBrand />
          <FooterNav />
          <FooterContact />
          <FooterHours />
        </div>
        <FooterBottom />
      </div>
    </footer>
  );
}
