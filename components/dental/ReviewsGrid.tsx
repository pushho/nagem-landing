import { ReviewCard } from "./ReviewCard";
import { reviews } from "./reviews-data";

export function ReviewsGrid() {
  return (
    <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-11 lg:grid-cols-3 lg:gap-5">
      {reviews.map((review) => (
        <li key={review.name}>
          <ReviewCard review={review} />
        </li>
      ))}
    </ul>
  );
}
