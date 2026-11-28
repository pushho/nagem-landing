export function ReviewsHeader() {
  return (
    <div className="flex items-center justify-center gap-5 sm:gap-7">
      <span
        className="hidden h-px w-16 bg-gradient-to-r from-transparent to-nagem-gold sm:block sm:w-24"
        aria-hidden="true"
      />
      <h2
        id="reviews-heading"
        className="text-center font-serif text-[1.85rem] leading-tight font-medium tracking-[-0.02em] text-nagem-ink sm:text-[2.15rem] lg:text-[2.35rem]"
      >
        What Our Patients Say
      </h2>
      <span
        className="hidden h-px w-16 bg-gradient-to-l from-transparent to-nagem-gold sm:block sm:w-24"
        aria-hidden="true"
      />
    </div>
  );
}
