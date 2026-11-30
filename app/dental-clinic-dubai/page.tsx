import type { Metadata } from "next";
import {
  DentalFooter,
  DentalHero,
  DentalNavbar,
  DentalTreatments,
  FloatingContact,
  NagemExperience,
  PatientReviews,
  SmileCta,
  WhyChooseNagem,
} from "@/components/dental";

export const metadata: Metadata = {
  title: "Best Dental Clinic & Dentist in Dubai",
  description:
    "Nagem Clinic is an affordable dental clinic in Dubai offering dental care and dental services at Al Barsha 1 and International City. Visit a trusted dentist in Dubai, best dentist in Al Barsha, dental clinic near Al Barsha, or dentist in International City.",
  keywords: [
    "Dental clinic in Dubai",
    "Dentist in Dubai",
    "Best dental clinic in Dubai",
    "Dental care in Dubai",
    "Dental services in Dubai",
    "Dental clinic near me",
    "Best dentist in Dubai",
    "Affordable dental clinic in Dubai",
    "Dental clinic in Al Barsha",
    "Best dentist in Al Barsha",
    "Dental clinic near Al Barsha",
    "Dentist in International City",
  ],
  openGraph: {
    title: "Best Dental Clinic in Dubai | Nagem Clinic",
    description:
      "Dental care in Dubai at Nagem Clinic — trusted dentists in Al Barsha and International City for whitening, cleaning, root canal, fillings, and more.",
  },
};

export default function DentalPage() {
  return (
    <>
      <main>
        <DentalNavbar />
        <DentalHero />
        <DentalTreatments />
        <WhyChooseNagem />
        <NagemExperience />
        <PatientReviews />
        <SmileCta />
      </main>
      <DentalFooter />
      <FloatingContact />
    </>
  );
}
