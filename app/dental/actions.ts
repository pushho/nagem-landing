"use server";

import {
  attributionKeys,
  clinicOptions,
  treatmentOptions,
  type LeadFormState,
  type LeadField,
} from "@/components/dental/lead-options";

const successMessage =
  "Thank you. A coordinator will call you shortly to arrange your visit.";

function readText(formData: FormData, key: string, max = 120) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function submitLead(
  _previous: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  if (readText(formData, "company", 200)) {
    return { status: "success", message: successMessage };
  }

  const name = readText(formData, "name", 80);
  const phone = readText(formData, "phone", 24);
  const clinic = readText(formData, "clinic", 40);
  const treatment = readText(formData, "treatment", 80);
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

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors,
    };
  }

  const lead = {
    name,
    phone,
    clinic,
    treatment,
    page: readText(formData, "page", 300),
    attribution: Object.fromEntries(
      attributionKeys.map((key) => [key, readText(formData, key, 200)]),
    ),
    submittedAt: new Date().toISOString(),
  };

  const webhook = process.env.LEAD_WEBHOOK_URL;

  if (!webhook) {
    console.info("[lead]", JSON.stringify(lead));
    return { status: "success", message: successMessage };
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      return {
        status: "error",
        message: "We couldn't send your request. Please call us or try again.",
      };
    }
  } catch {
    return {
      status: "error",
      message: "We couldn't send your request. Please call us or try again.",
    };
  }

  return { status: "success", message: successMessage };
}
