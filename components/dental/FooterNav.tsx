const links = [
  { label: "Dental Treatments", href: "#treatments" },
  { label: "Why Choose Us", href: "#why-choose" },
  { label: "The Experience", href: "#experience" },
  { label: "Reviews", href: "#reviews" },
  { label: "Locations", href: "#locations" },
] as const;

export function FooterNav() {
  return (
    <div>
      <h3 className="text-[12px] font-semibold tracking-[0.16em] text-nagem-gold-dark uppercase">
        Explore
      </h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-[14px] text-nagem-ink/80 transition hover:text-nagem-gold-dark"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
