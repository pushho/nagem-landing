import { NavLogo } from "./NavLogo";

export function FooterBrand() {
  return (
    <div className="max-w-[280px]">
      <NavLogo />
      <p className="mt-4 text-[14px] leading-relaxed text-nagem-muted">
        Premium dental care in Dubai — personalized treatments for healthier,
        more confident smiles.
      </p>
    </div>
  );
}
