import { StarIcon } from "./icons";
import type { Review } from "./reviews-data";

type ReviewCardProps = {
  review: Review;
};

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="flex h-full flex-col rounded-[18px] bg-[#f3f1ee] px-5 py-5 shadow-[0_10px_28px_rgba(0,0,0,0.04)] sm:px-6 sm:py-6">
      <div className="flex items-start gap-3">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold tracking-wide text-white"
          style={{ backgroundColor: review.accent }}
          aria-hidden="true"
        >
          {review.initials}
        </div>
        <div className="min-w-0 pt-0.5">
          <p className="text-[15px] font-semibold text-nagem-ink">
            {review.name}
          </p>
          <div
            className="mt-1 flex items-center gap-0.5 text-nagem-gold"
            aria-label={`${review.rating ?? 5} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, index) => (
              <StarIcon
                key={index}
                className={`h-3.5 w-3.5 ${
                  index < Math.round(review.rating ?? 5)
                    ? "text-nagem-gold"
                    : "text-nagem-line"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <p className="mt-4 text-[14px] leading-relaxed text-nagem-muted">
        &ldquo;{review.quote}&rdquo;
      </p>
    </article>
  );
}
