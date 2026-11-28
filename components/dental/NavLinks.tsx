import { ChevronDownIcon } from "./icons";

const links = [
  { label: "Dental Treatments", href: "#treatments", hasDropdown: true },
  { label: "Our Dentists", href: "#dentists" },
  { label: "Reviews", href: "#reviews" },
  { label: "Locations", href: "#locations" },
] as const;

export function NavLinks() {
  return (
    <nav aria-label="Primary" className="hidden items-center gap-7 xl:gap-10 lg:flex">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className="inline-flex items-center gap-1 text-[15px] text-nagem-ink transition hover:text-nagem-gold-dark"
        >
          {link.label}
          {"hasDropdown" in link && link.hasDropdown ? (
            <ChevronDownIcon className="h-3.5 w-3.5 text-nagem-ink/50" />
          ) : null}
        </a>
      ))}
    </nav>
  );
}
