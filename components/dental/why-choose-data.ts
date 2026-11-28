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
    description: "Experienced and caring dentists focused on your smile.",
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
    description: "Visit us at Al Barsha 1 or International City, Dubai.",
    Icon: LocationsBadgeIcon,
  },
];
