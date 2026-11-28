export type Treatment = {
  title: string;
  description: string;
  image: string;
  href: string;
};

export const treatments: Treatment[] = [
  {
    title: "Teeth Whitening",
    description:
      "Brighten your smile and remove stains for a whiter, more radiant look.",
    image: "/assets/treatments/teeth-whitening.webp",
    href: "#whitening",
  },
  {
    title: "Teeth Cleaning & Polishing",
    description: "Remove plaque and tartar for healthier teeth and gums.",
    image: "/assets/treatments/teeth-cleaning.webp",
    href: "#cleaning",
  },
  {
    title: "Root Canal Treatment",
    description: "Treat infection and preserve your natural tooth.",
    image: "/assets/treatments/root-canal.webp",
    href: "#root-canal",
  },
  {
    title: "Dental Fillings",
    description: "Restore teeth affected by cavities or minor damage.",
    image: "/assets/treatments/dental-fillings.webp",
    href: "#fillings",
  },
];
