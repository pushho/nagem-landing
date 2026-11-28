import { ReviewsGrid } from "./ReviewsGrid";
import { ReviewsHeader } from "./ReviewsHeader";

export function PatientReviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-white px-5 py-14 md:px-8 lg:px-14 lg:py-16 xl:px-[100px]"
    >
      <div className="mx-auto">
        <ReviewsHeader />
        <ReviewsGrid />
      </div>
    </section>
  );
}
