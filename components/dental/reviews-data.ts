export type Review = {
  name: string;
  quote: string;
  initials: string;
  accent: string;
  rating?: number;
};

/** Google Maps listing for Nagem Dental Diet & Laser Center — Al Barsha */
export const googleReviewsMeta = {
  rating: 4.8,
  total: 666,
  mapsUrl:
    "https://www.google.com/maps/place/Nagem+Dental+Diet+%26+Laser+Center-+Al+Barsha/@25.1135578,55.1939773,17z/data=!4m8!3m7!1s0x3e5f6bbd5d2215fb:0x611453f0c4e4159!8m2!3d25.1135578!4d55.1939773!9m1!1b1!16s%2Fg%2F11c2q2pbhs",
  placeName: "Nagem Dental Diet & Laser Center- Al Barsha",
} as const;

const accents = ["#d6a443", "#8c6a1f", "#b8893a", "#c4922e", "#a07830", "#9a7a35"] as const;

function initialsFromName(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!)
    .join("")
    .toUpperCase();
}

const googleQuotes = [
  {
    name: "Miho Shibata",
    quote:
      "I came in for cleaning, whitening, polishing, and a consultation, and everything was handled so smoothly. The dentist explained everything clearly without being pushy, and the results exceeded my expectations — my teeth look so much brighter and cleaner.",
  },
  {
    name: "Abelyn Villagracia",
    quote:
      "I had my teeth whitening at Nagem Clinic and I couldn’t be happier with the results. The team was welcoming, professional, and very attentive. The results were visible right away — my teeth look brighter and cleaner.",
  },
  {
    name: "Princess Paula Salvan",
    quote:
      "Dr. Green took excellent care of my teeth and gave clear, honest recommendations without any pressure. The dental assistant kept me well-informed, prices are reasonable, and the admin staff were friendly and responsive.",
  },
  {
    name: "Antonette Pesino",
    quote:
      "Dr. Bakeer is truly the best dentist. He explains everything clearly and makes you feel comfortable and confident about the treatment. Special thanks to MJ at reception — highly recommended!",
  },
  {
    name: "Nadeea Shahzad",
    quote:
      "Dr. Aparna was amazing and extra careful to ensure I feel comfortable and achieve the results I wanted with teeth whitening. The receptionist Leen and Mia were very warm and welcoming.",
  },
  {
    name: "Amish Patel",
    quote:
      "Amazing service from Dr. Green and Dr. Aparna for my hygiene clean and teeth whitening. Highly recommended.",
  },
] as const;

export const reviews: Review[] = googleQuotes.map((review, index) => ({
  name: review.name,
  quote: review.quote,
  initials: initialsFromName(review.name),
  accent: accents[index % accents.length]!,
  rating: 5,
}));
