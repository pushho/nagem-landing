import type { ComponentType, SVGProps } from "react";
import {
  DiamondIcon,
  LocationsBadgeIcon,
  ShieldCheckIcon,
} from "./icons";

export type WhyChooseFeature = {
  title: string;
  description: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export const whyChooseFeatures: WhyChooseFeature[] = [
  {
    title: "Expert Dental Team",
    description:
      "Experienced dentists in Dubai focused on comfortable, lasting care.",
    Icon: DiamondIcon,
  },
  {
    title: "Advanced Technology",
    description:
      "Modern equipment for safe, precise and comfortable treatments.",
    Icon: ShieldCheckIcon,
  },
  {
    title: "Two Convenient Locations",
    description:
      "1. Dental clinic in Al Barsha 1\n2. International City, Dubai.",
    Icon: LocationsBadgeIcon,
  },
];
