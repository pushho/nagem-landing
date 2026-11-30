import Image from "next/image";
import { NavLogo } from "./NavLogo";

export function FooterBrand() {
  return (
    <div className="max-w-[280px]">
      {/* <NavLogo /> */}
      <Image src="/nagem-logo.png" alt="Nagem Clinic" width={100} height={100} className="w-auto h-[40px] bg-nagem-gold/80 rounded-lg" />
      <p className="mt-4 text-[14px] leading-relaxed text-nagem-muted">
        Affordable dental clinic in Dubai with personalized dental care near
        Al Barsha and International City for healthier, more confident smiles.
      </p>
    </div>
  );
}
