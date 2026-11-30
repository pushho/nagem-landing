export type DentalOffer = {
  name: string;
  original: number;
  offer: number;
  from?: boolean;
};

export const dentalOffers: DentalOffer[] = [
  { name: "Scaling & Polishing", original: 350, offer: 199 },
  { name: "Teeth Whitening", original: 500, offer: 349 },
  { name: "Dental Veneers", original: 600, offer: 499, from: true },
  { name: "Dental Filling", original: 400, offer: 199, from: true },
];
