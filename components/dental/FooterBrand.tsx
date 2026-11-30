import Image from "next/image";
import { assetPath } from "@/lib/paths";

export function FooterBrand() {
  return (
    <div className="max-w-[280px]">
      <Image
        src={assetPath("/nagem-logo.png")}
        alt="Nagem Clinic"
        width={100}
        height={100}
        className="h-[40px] w-auto rounded-lg bg-nagem-gold/80"
      />
      <p className="mt-4 text-[14px] leading-relaxed text-nagem-muted">
        Affordable dental clinic in Dubai with personalized dental care near
        Al Barsha and International City for healthier, more confident smiles.
      </p>
    </div>
  );
}
