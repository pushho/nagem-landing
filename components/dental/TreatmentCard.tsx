import Image from "next/image";
import { assetPath } from "@/lib/paths";
import { ArrowRightIcon } from "./icons";
import type { Treatment } from "./treatments-data";

type TreatmentCardProps = {
  treatment: Treatment;
};

export function TreatmentCard({ treatment }: TreatmentCardProps) {
  return (
    <a
      href={treatment.href}
      className="group relative flex h-full flex-col overflow-hidden rounded-[26px] bg-[#f3eee6] px-5 pt-6 pb-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(140,106,31,0.10)]"
    >
      <div className="relative mx-auto mb-1 aspect-[1/0.92] w-full max-w-[210px] shrink-0">
        <Image
          src={assetPath(treatment.image)}
          alt=""
          fill
          sizes="(min-width: 1024px) 210px, 45vw"
          quality={95}
          className="object-contain object-center transition duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="relative z-10 mt-auto flex flex-col md:pr-12">
        <h3 className="text-[14px] md:text-[16.5px] leading-snug font-semibold tracking-[-0.015em] text-nagem-ink">
          {treatment.title}
        </h3>
        <p className="mt-2 min-h-[63px] text-[11px] md:text-[13px] leading-[1.55] text-nagem-muted">
          {treatment.description}
        </p>
      </div>

      <span
        className="absolute right-5 bottom-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-nagem-gold text-nagem-gold transition duration-300 group-hover:bg-nagem-gold group-hover:text-nagem-ink"
        aria-hidden="true"
      >
        <ArrowRightIcon className="h-4 w-4" />
      </span>
    </a>
  );
}
