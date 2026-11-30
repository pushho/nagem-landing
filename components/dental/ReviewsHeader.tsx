import { StarIcon } from "./icons";
import { googleReviewsMeta } from "./reviews-data";

export function ReviewsHeader() {
  return (
    <div className="mx-auto max-w-[720px] text-center">
      <div className="flex items-center justify-center gap-5 sm:gap-7">
        <span
          className="hidden h-px w-16 bg-gradient-to-r from-transparent to-nagem-gold sm:block sm:w-24"
          aria-hidden="true"
        />
        <h2
          id="reviews-heading"
          className="font-serif text-[1.85rem] leading-tight font-medium tracking-[-0.02em] text-nagem-ink sm:text-[2.15rem] lg:text-[2.35rem]"
        >
          What Our Dubai Patients Say
        </h2>
        <span
          className="hidden h-px w-16 bg-gradient-to-l from-transparent to-nagem-gold sm:block sm:w-24"
          aria-hidden="true"
        />
      </div>

      <a
        href={googleReviewsMeta.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-2.5 text-[14px] text-nagem-muted transition hover:text-nagem-gold-dark"
      >
        <span className="font-semibold text-nagem-ink tabular-nums">
          {googleReviewsMeta.rating.toFixed(1)}
        </span>
        <span
          className="inline-flex items-center gap-0.5 text-nagem-gold"
          aria-label={`${googleReviewsMeta.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }).map((_, index) => (
            <StarIcon key={index} className="h-3.5 w-3.5" />
          ))}
        </span>
        <span>
          {googleReviewsMeta.total.toLocaleString()} Google reviews
        </span>
      </a>
    </div>
  );
}
