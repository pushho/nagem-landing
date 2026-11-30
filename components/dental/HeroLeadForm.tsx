"use client";

import { useEffect, useState, Suspense, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircleIcon, ChevronDownIcon } from "./icons";
import {
  attributionKeys,
  clinicOptions,
  initialLeadFormState,
  treatmentOptions,
  type LeadField,
  type LeadFormState,
} from "./lead-options";
import {
  buildWeb3FormsBody,
  readLeadFromFormData,
  successMessage,
  validationErrorState,
} from "./lead-validation";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const fieldClass =
  "h-11 w-full rounded-[10px] border border-nagem-line bg-nagem-ivory px-3.5 text-[14.5px] text-nagem-ink outline-none transition placeholder:text-nagem-muted/70 focus:border-nagem-gold aria-invalid:border-[#9a3b32]";

type LeadValues = Record<LeadField, string>;

const emptyLeadValues: LeadValues = {
  name: "",
  phone: "",
  clinic: "",
  treatment: "",
};

export function HeroLeadForm() {
  const [state, setState] = useState<LeadFormState>(initialLeadFormState);
  const [pending, setPending] = useState(false);
  const [values, setValues] = useState<LeadValues>(emptyLeadValues);

  function updateValue(field: LeadField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  useEffect(() => {
    if (state.status !== "success") return;

    const win = window as Window & { dataLayer?: Record<string, unknown>[] };
    win.dataLayer = win.dataLayer ?? [];
    win.dataLayer.push({
      event: "generate_lead",
      form_id: "hero_lead",
    });
  }, [state.status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const { honeypot, payload, fieldErrors } = readLeadFromFormData(formData);

    if (honeypot) {
      setState({ status: "success", message: successMessage });
      return;
    }

    if (Object.keys(fieldErrors).length > 0) {
      setState(validationErrorState(fieldErrors));
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setState({
        status: "error",
        message: "We couldn't send your request. Please call us or try again.",
      });
      return;
    }

    setPending(true);
    setState(initialLeadFormState);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(buildWeb3FormsBody(accessKey, payload)),
      });

      const result = (await response.json().catch(() => null)) as {
        success?: boolean;
      } | null;

      if (!response.ok || !result?.success) {
        setState({
          status: "error",
          message:
            "We couldn't send your request. Please call us or try again.",
        });
        return;
      }

      setState({ status: "success", message: successMessage });
      setValues(emptyLeadValues);
    } catch {
      setState({
        status: "error",
        message: "We couldn't send your request. Please call us or try again.",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <div
      id="book"
      className="hero-animate-up scroll-mt-28 rounded-[18px] border border-nagem-line bg-white/95 p-4 shadow-[0_18px_40px_rgba(92,70,28,0.08)] sm:p-5 [animation-delay:360ms]"
    >
      {state.status === "success" ? (
        <div role="status" className="px-2 py-6 text-center">
          <CheckCircleIcon className="mx-auto h-9 w-9 text-nagem-gold-dark" />
          <p className="mt-3 font-serif text-[1.65rem] leading-tight text-nagem-ink">
            Request received
          </p>
          <p className="mx-auto mt-2 max-w-[320px] text-[14.5px] leading-relaxed text-nagem-muted">
            {state.message}
          </p>
          <a
            href="tel:+97143500350"
            className="mt-4 inline-flex text-[14px] font-medium text-nagem-gold-dark underline-offset-2 hover:underline"
          >
            Or call +971 4 350 0350
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="relative" noValidate>
          <p className="text-[12px] font-medium tracking-[0.2em] text-nagem-gold-dark uppercase">
            Request a callback
          </p>

          <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
            <Field
              label="Full name"
              name="name"
              autoComplete="name"
              value={values.name}
              onValueChange={updateValue}
              error={state.fieldErrors?.name}
            />
            <Field
              label="Phone number"
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              value={values.phone}
              onValueChange={updateValue}
              error={state.fieldErrors?.phone}
            />
            <SelectField
              label="Preferred clinic"
              name="clinic"
              options={clinicOptions}
              value={values.clinic}
              onValueChange={updateValue}
              error={state.fieldErrors?.clinic}
            />
            <SelectField
              label="Treatment"
              name="treatment"
              options={treatmentOptions}
              value={values.treatment}
              onValueChange={updateValue}
              error={state.fieldErrors?.treatment}
            />
          </div>

          <div
            className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0"
            aria-hidden="true"
          >
            <label>
              Company
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
              />
            </label>
          </div>

          <Suspense fallback={null}>
            <AttributionFields />
          </Suspense>

          {state.status === "error" && state.message ? (
            <p role="alert" className="mt-3 text-[13px] text-[#9a3b32]">
              {state.message}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={pending}
            className="mt-3.5 inline-flex h-12 w-full items-center justify-center rounded-[10px] bg-nagem-gold text-[15px] font-medium text-black shadow-[0_8px_24px_rgba(214,164,67,0.28)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#c4922e] hover:shadow-[0_12px_28px_rgba(214,164,67,0.38)] disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {pending ? "Sending…" : "Request a Callback"}
          </button>

          <p className="mt-2.5 text-center text-[12.5px] leading-relaxed text-nagem-muted">
            We only use your number to arrange this visit. Prefer to message?{" "}
            <a
              href="https://wa.me/971506666666"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-nagem-gold-dark underline-offset-2 hover:underline"
            >
              WhatsApp us
            </a>
          </p>
        </form>
      )}
    </div>
  );
}

function AttributionFields() {
  const searchParams = useSearchParams();

  return (
    <>
      <input type="hidden" name="page" value="/ads/dental-clinic-dubai/" />
      {attributionKeys.map((key) => (
        <input
          key={key}
          type="hidden"
          name={key}
          value={searchParams.get(key) ?? ""}
        />
      ))}
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  inputMode,
  value,
  onValueChange,
  error,
}: {
  label: string;
  name: LeadField;
  type?: "text" | "tel";
  autoComplete: string;
  inputMode?: "tel";
  value: string;
  onValueChange: (field: LeadField, value: string) => void;
  error?: string;
}) {
  const errorId = error ? `${name}-error` : undefined;

  return (
    <label className="block">
      <span className="mb-1.5 block text-[12px] font-medium text-nagem-ink/75">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        inputMode={inputMode}
        value={value}
        onChange={(event) => onValueChange(name, event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={errorId}
        className={fieldClass}
      />
      {error ? (
        <span id={errorId} className="mt-1 block text-[12px] text-[#9a3b32]">
          {error}
        </span>
      ) : null}
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
  value,
  onValueChange,
  error,
}: {
  label: string;
  name: LeadField;
  options: readonly string[];
  value: string;
  onValueChange: (field: LeadField, value: string) => void;
  error?: string;
}) {
  const errorId = error ? `${name}-error` : undefined;

  return (
    <label className="block">
      <span className="mb-1.5 block text-[12px] font-medium text-nagem-ink/75">
        {label}
      </span>
      <span className="relative block">
        <select
          name={name}
          required
          value={value}
          onChange={(event) => onValueChange(name, event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          className={`${fieldClass} appearance-none pr-9`}
        >
          <option value="" disabled>
            Select
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-nagem-muted" />
      </span>
      {error ? (
        <span id={errorId} className="mt-1 block text-[12px] text-[#9a3b32]">
          {error}
        </span>
      ) : null}
    </label>
  );
}
