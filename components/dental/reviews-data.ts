export type Review = {
  name: string;
  quote: string;
  initials: string;
  accent: string;
};

export const reviews: Review[] = [
  {
    name: "Sara M.",
    quote:
      "Excellent dental care! The team was professional, gentle and very welcoming.",
    initials: "SM",
    accent: "#d6a443",
  },
  {
    name: "Ahmed K.",
    quote:
      "I did teeth whitening at Nagem Clinic and the results were amazing. Highly recommend!",
    initials: "AK",
    accent: "#8c6a1f",
  },
  {
    name: "Lina A.",
    quote:
      "A great experience from start to finish. Modern clinic and very friendly staff.",
    initials: "LA",
    accent: "#b8893a",
  },
];
