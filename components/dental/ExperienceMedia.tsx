import Image from "next/image";

export function ExperienceMedia() {
  return (
    <div className="relative h-[250px] w-full overflow-hidden rounded-tr-[88px] sm:h-[320px] lg:h-full lg:min-h-[360px] lg:rounded-tr-[120px]">
      <Image
        src="/assets/nagem_clinic_dental_room_asset.png"
        alt="Modern treatment room at Nagem Clinic"
        fill
        sizes="(min-width: 1024px) 56vw, 100vw"
        quality={95}
        className="object-cover object-[center_45%]"
      />
    </div>
  );
}
