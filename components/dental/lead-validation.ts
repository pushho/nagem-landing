import {
  attributionKeys,
  clinicOptions,
  treatmentOptions,
  type LeadField,
  type LeadFormState,
} from "./lead-options";

const successMessage =
  "Thank you. A coordinator will call you shortly to arrange your visit.";

export { successMessage };

export type LeadPayload = {
  name: string;
  phone: string;
  clinic: string;
  treatment: string;
  page: string;
  attribution: Record<(typeof attributionKeys)[number], string>;
};

export function readLeadFromFormData(formData: FormData): {
  honeypot: boolean;
  payload: LeadPayload;
  fieldErrors: Partial<Record<LeadField, string>>;
} {
  const read = (key: string, max = 120) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  };

  if (read("company", 200)) {
    return {
      honeypot: true,
      payload: {
        name: "",
        phone: "",
        clinic: "",
        treatment: "",
        page: "/ads/dental-clinic-dubai/",
        attribution: Object.fromEntries(
          attributionKeys.map((key) => [key, ""]),
        ) as LeadPayload["attribution"],
      },
      fieldErrors: {},
    };
  }

  const name = read("name", 80);
  const phone = read("phone", 24);
  const clinic = read("clinic", 40);
  const treatment = read("treatment", 80);
  const page = read("page", 300) || "/ads/dental-clinic-dubai/";
  const digits = phone.replace(/\D/g, "");

  const fieldErrors: Partial<Record<LeadField, string>> = {};

  if (!/^[\p{L}][\p{L}\s.'-]{1,79}$/u.test(name)) {
    fieldErrors.name = "Enter your full name.";
  }

  if (digits.length < 8 || digits.length > 15) {
    fieldErrors.phone = "Enter a valid phone number.";
  }

  if (!clinicOptions.includes(clinic as (typeof clinicOptions)[number])) {
    fieldErrors.clinic = "Choose a clinic.";
  }

  if (
    !treatmentOptions.includes(treatment as (typeof treatmentOptions)[number])
  ) {
    fieldErrors.treatment = "Choose a treatment.";
  }

  return {
    honeypot: false,
    payload: {
      name,
      phone,
      clinic,
      treatment,
      page,
      attribution: Object.fromEntries(
        attributionKeys.map((key) => [key, read(key, 200)]),
      ) as LeadPayload["attribution"],
    },
    fieldErrors,
  };
}

export function validationErrorState(
  fieldErrors: Partial<Record<LeadField, string>>,
): LeadFormState {
  return {
    status: "error",
    message: "Please check the highlighted fields.",
    fieldErrors,
  };
}

export function buildWeb3FormsBody(
  accessKey: string,
  payload: LeadPayload,
): Record<string, string> {
  const attributionLines = attributionKeys
    .filter((key) => payload.attribution[key])
    .map((key) => `${key}: ${payload.attribution[key]}`)
    .join("\n");

  const message = [
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    `Preferred clinic: ${payload.clinic}`,
    `Treatment: ${payload.treatment}`,
    `Page: ${payload.page}`,
    attributionLines ? `\nAttribution\n${attributionLines}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return {
    access_key: accessKey,
    subject: `Dental callback request — ${payload.clinic}`,
    from_name: "Nagem Clinic Dental",
    name: payload.name,
    phone: payload.phone,
    clinic: payload.clinic,
    treatment: payload.treatment,
    page: payload.page,
    ...payload.attribution,
    message,
  };
}
