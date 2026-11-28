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
