/**
 * Shared enquiry schema and validation, used by both the browser form
 * and the /api/enquiry route so the rules can never drift apart.
 */

export type EnquiryField = "fullName" | "phone" | "email" | "country" | "product" | "message";

export type EnquiryInput = Record<EnquiryField, string> & {
  /** Honeypot: must stay empty. Bots tend to fill every field. */
  website?: string;
  /** Which form on the site the enquiry came from. */
  source?: string;
};

export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

const LIMITS: Record<EnquiryField, { min: number; max: number; required: boolean }> = {
  fullName: { min: 2, max: 100, required: true },
  phone: { min: 7, max: 24, required: true },
  email: { min: 5, max: 254, required: true },
  country: { min: 2, max: 80, required: true },
  product: { min: 2, max: 200, required: true },
  message: { min: 0, max: 3000, required: false },
};

const LABELS: Record<EnquiryField, string> = {
  fullName: "your full name",
  phone: "your phone number",
  email: "your email",
  country: "your country",
  product: "the product you require",
  message: "your requirements",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Digits with an optional leading +, and the spaces, dots, dashes and brackets people type between them. */
const PHONE_RE = /^\+?[\d\s().-]+$/;

export const SOURCES = ["quick", "full", "product"] as const;

export function normalise(raw: Partial<Record<string, unknown>>): EnquiryInput {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  return {
    fullName: str(raw.fullName).replace(/\s+/g, " "),
    phone: str(raw.phone).replace(/\s+/g, " "),
    email: str(raw.email).toLowerCase(),
    country: str(raw.country),
    product: str(raw.product).replace(/\s+/g, " "),
    message: str(raw.message),
    website: str(raw.website),
    source: SOURCES.includes(str(raw.source) as (typeof SOURCES)[number]) ? str(raw.source) : "full",
  };
}

export function validateField(field: EnquiryField, value: string): string | undefined {
  const rule = LIMITS[field];
  if (!value) return rule.required ? `Please enter ${LABELS[field]}.` : undefined;
  if (value.length < rule.min) return `Please enter ${LABELS[field]}.`;
  if (value.length > rule.max) return `Please keep this under ${rule.max} characters.`;
  if (field === "email" && !EMAIL_RE.test(value)) return "Please enter a valid email address.";
  if (field === "phone" && (!PHONE_RE.test(value) || value.replace(/\D/g, "").length < 7)) {
    return "Please enter a valid phone number, with your country code.";
  }
  return undefined;
}

export function validateEnquiry(input: EnquiryInput, fields?: readonly EnquiryField[]): EnquiryErrors {
  const errors: EnquiryErrors = {};
  for (const field of fields ?? (Object.keys(LIMITS) as EnquiryField[])) {
    const message = validateField(field, input[field] ?? "");
    if (message) errors[field] = message;
  }
  return errors;
}

export const FIELD_LIMITS = LIMITS;
