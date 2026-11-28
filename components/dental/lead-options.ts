import { treatments } from "./treatments-data";

export const clinicOptions = ["Al Barsha 1", "International City"] as const;

export const treatmentOptions = [
  "General consultation",
  ...treatments.map((treatment) => treatment.title),
  "Not sure yet",
] as const;

export const attributionKeys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
  "gbraid",
  "wbraid",
] as const;

export type LeadField = "name" | "phone" | "clinic" | "treatment";

export type LeadFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<LeadField, string>>;
};

export const initialLeadFormState: LeadFormState = {
  status: "idle",
  message: "",
};
