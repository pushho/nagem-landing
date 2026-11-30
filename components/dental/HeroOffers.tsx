import { ArrowRightIcon } from "./icons";
import { dentalOffers, type DentalOffer } from "./offers-data";

export function HeroOffers() {
  return (
    <div className="hero-animate-up overflow-hidden rounded-[20px] border border-nagem-line bg-nagem-line shadow-[0_18px_44px_rgba(92,70,28,0.10)] [animation-delay:520ms]">
      <ul className="grid grid-cols-2 gap-px lg:grid-cols-[minmax(0,0.95fr)_repeat(4,minmax(0,1fr))]">
        <li className="col-span-2 flex items-center justify-between gap-4 bg-nagem-ink px-5 py-4 lg:col-span-1 lg:flex-col lg:items-start lg:justify-center lg:gap-2.5 lg:px-6">
          <h2 className="font-serif text-[1.35rem] leading-tight text-white lg:text-[1.5rem]">
            Special Offers
          </h2>
          <a
            href="#book"
            className="group inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-nagem-gold-soft transition hover:text-nagem-gold"
          >
            Claim an offer
            <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
          </a>
        </li>
        {dentalOffers.map((offer) => (
          <OfferCell key={offer.name} offer={offer} />
        ))}
      </ul>
    </div>
  );
}

function OfferCell({ offer }: { offer: DentalOffer }) {
  return (
    <li className="flex flex-col justify-between gap-3 bg-white px-4 py-4 sm:px-5 lg:px-6 lg:py-5">
      <p className="text-[13.5px] leading-snug font-medium text-nagem-ink">
        {offer.name}
      </p>
      <p className="flex flex-col items-start gap-1 xl:flex-row xl:flex-wrap xl:items-baseline xl:gap-x-2">
        <span className="order-2 whitespace-nowrap xl:order-1">
          <span className="sr-only">Offer price </span>
          {offer.from ? (
            <span className="mr-1 text-[10px] font-medium tracking-[0.14em] text-nagem-gold-dark uppercase">
              From
            </span>
          ) : null}
          <span className="font-serif text-[1.6rem] leading-none tracking-[-0.03em] text-nagem-ink tabular-nums">
            {offer.offer}
          </span>
          <span className="ml-1 text-[11px] font-medium text-nagem-gold-dark">
            AED
          </span>
        </span>
        <span className="order-1 text-[12px] whitespace-nowrap text-nagem-muted line-through decoration-nagem-muted/50 xl:order-2">
          <span className="sr-only">Original price </span>
          <span className="tabular-nums">{offer.original} AED</span>
        </span>
      </p>
    </li>
  );
}
