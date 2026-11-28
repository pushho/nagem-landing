export function WhyChooseTitle() {
  return (
    <div className="relative h-full min-h-[168px] lg:min-h-[188px]">
      {/* Cream shows through outside the white curved panel */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 420 188"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 0 H330 C372 24 402 62 402 94 C402 126 372 164 330 188 H0 Z"
          fill="white"
        />
        <path
          d="M330 0 C372 24 402 62 402 94 C402 126 372 164 330 188"
          fill="none"
          stroke="var(--nagem-gold)"
          strokeWidth="1.75"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="relative z-10 flex h-full items-center px-7 py-8 sm:px-9 lg:px-10 lg:pr-16 xl:pr-20">
        <h2
          id="why-choose-heading"
          className="max-w-[280px] font-serif text-[1.7rem] leading-[1.2] font-medium tracking-[-0.02em] text-nagem-ink sm:max-w-[300px] sm:text-[1.95rem] lg:text-[2.1rem]"
        >
          Why Choose Nagem Clinic for Your Dental Care?
        </h2>
      </div>
    </div>
  );
}
