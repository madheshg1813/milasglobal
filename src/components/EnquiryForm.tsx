import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { COUNTRIES } from "@/lib/countries";
import { ENQUIRE_EVENT, type EnquireDetail } from "@/lib/enquire-event";
import {
  FIELD_LIMITS,
  validateEnquiry,
  validateField,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryInput,
} from "@/lib/enquiry";
import { Alert, ArrowRight, Check } from "./Icons";

type Variant = "quick" | "full";

/** Set by src/scripts/site.ts when the visit started from an ad. */
const AD_VISIT_KEY = "milas:from-ad";
/** Read by the thank-you pages (src/components/ThankYou.astro). */
const ENQUIRY_KEY = "milas:enquiry";

// Storage can be blocked (private modes, strict settings): the redirect still happens without it.
function readSession(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}
function writeSession(key: string, value: string) {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    /* the thank-you page falls back to its general wording */
  }
}

// Only what is needed to reply: name, phone, email, country and product. Extra details are optional.
const QUICK_FIELDS = ["product", "fullName", "phone", "email", "country"] as const satisfies readonly EnquiryField[];
const FULL_FIELDS = ["fullName", "phone", "email", "country", "product", "message"] as const satisfies readonly EnquiryField[];

const EMPTY: EnquiryInput = {
  fullName: "",
  phone: "",
  email: "",
  country: "",
  product: "",
  message: "",
  website: "",
};

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; reference: string; name: string; product: string; email: string }
  | { kind: "error"; message: string };

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

type Props = {
  variant?: Variant;
  /** Listen for "Enquire" links to prefill the product. */
  listen?: boolean;
  /** Unique per form on the page: each Astro island is its own React root, so useId() could repeat. */
  idPrefix: string;
  /** Shown as a fallback in error messages when set. */
  contactEmail?: string;
};

export function EnquiryForm({ variant = "full", listen = false, idPrefix, contactEmail }: Props) {
  const uid = `enq-${idPrefix}`;
  const fields = variant === "quick" ? QUICK_FIELDS : FULL_FIELDS;
  const [values, setValues] = useState<EnquiryInput>(EMPTY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const productRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const id = (f: string) => `${uid}-${f}`;
  // ~200 country <option>s per form are only rendered once the visitor
  // engages with the form (any field focus, incl. autofill, or pressing the
  // select). Keeps them out of the initial HTML and hydration work.
  const [countriesReady, setCountriesReady] = useState(false);
  const loadCountries = () => {
    if (!countriesReady) setCountriesReady(true);
  };

  // The main form can be prefilled from product cards and "Request a Product" buttons.
  useEffect(() => {
    if (!listen) return;
    const onEnquire = (e: Event) => {
      const { product } = (e as CustomEvent<EnquireDetail>).detail ?? {};
      window.milasPendingEnquiry = undefined;
      setStatus((s) => (s.kind === "success" ? { kind: "idle" } : s));
      if (product) {
        setValues((v) => ({ ...v, product }));
        setErrors((er) => ({ ...er, product: undefined }));
      }
      // Focus without scrolling (the link's own smooth scroll handles that).
      // Skip on touch screens, where focusing would pop the keyboard mid-scroll.
      if (window.matchMedia("(hover: hover)").matches) {
        window.setTimeout(() => {
          const el = productRef.current;
          if (!el) return;
          el.focus({ preventScroll: true });
          if (product) el.setSelectionRange(el.value.length, el.value.length);
        }, 50);
      }
    };
    window.addEventListener(ENQUIRE_EVENT, onEnquire);
    // A link clicked before this form loaded: apply it now.
    const pending = window.milasPendingEnquiry;
    if (pending) {
      onEnquire(new CustomEvent<EnquireDetail>(ENQUIRE_EVENT, { detail: pending }));
    }
    return () => window.removeEventListener(ENQUIRE_EVENT, onEnquire);
  }, [listen]);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const name = e.target.name as EnquiryField | "website";
    const value = e.target.value;
    setValues((v) => ({ ...v, [name]: value }));
    if (name !== "website" && errors[name]) {
      setErrors((er) => ({ ...er, [name]: validateField(name, value.trim()) }));
    }
  };

  const onBlur = (e: { target: { name: string; value: string } }) => {
    const name = e.target.name as EnquiryField;
    const value = e.target.value.trim();
    // Only flag a field on blur once the visitor has typed something into it.
    if (value) setErrors((er) => ({ ...er, [name]: validateField(name, value) }));
  };

  async function onSubmit(e: { preventDefault(): void }) {
    e.preventDefault();
    if (status.kind === "submitting") return;

    const trimmed = Object.fromEntries(
      Object.entries(values).map(([k, v]) => [k, typeof v === "string" ? v.trim() : v]),
    ) as EnquiryInput;
    const found = validateEnquiry(trimmed, fields);
    setErrors(found);
    const firstInvalid = fields.find((f) => found[f]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus({ kind: "submitting" });
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 20000);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...trimmed, source: variant }),
        signal: controller.signal,
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        reference?: string;
        error?: string;
        errors?: EnquiryErrors;
      };

      if (res.ok && data.ok && data.reference) {
        // Visitors from an ad (marked by src/scripts/site.ts) and the quick "ads" form land on their own thank-you
        // page, so ad platforms can count conversions by URL. Details go in sessionStorage, never in the URL.
        const fromAd = variant === "quick" || readSession(AD_VISIT_KEY) === "1";
        const sent = {
          name: trimmed.fullName.split(" ")[0] ?? "",
          product: trimmed.product,
          email: trimmed.email,
          reference: data.reference,
        };
        writeSession(ENQUIRY_KEY, JSON.stringify(sent));
        window.dataLayer?.push({ event: "enquiry_submitted", enquiry_source: fromAd ? "ads" : variant });
        window.location.assign(fromAd ? "/thank-you-ads" : "/thank-you");
        // Shown only if the browser stays on this page.
        setStatus({
          kind: "success",
          reference: data.reference,
          name: trimmed.fullName.split(" ")[0] ?? "",
          product: trimmed.product,
          email: trimmed.email,
        });
        setValues(EMPTY);
        setErrors({});
        return;
      }

      if (res.status === 422 && data.errors) {
        setErrors(data.errors);
        setStatus({ kind: "error", message: "Please check the highlighted fields and try again." });
        return;
      }

      setStatus({
        kind: "error",
        message: data.error ?? "We couldn't send your enquiry just now. Please try again in a moment.",
      });
    } catch (err) {
      const aborted = err instanceof DOMException && err.name === "AbortError";
      setStatus({
        kind: "error",
        message: aborted
          ? "The request took too long. Please check your connection and try again."
          : "We couldn't reach our server. Please check your connection and try again.",
      });
    } finally {
      window.clearTimeout(timer);
    }
  }

  // Move focus to the status message so screen reader users hear the outcome.
  useEffect(() => {
    if (status.kind === "success" || status.kind === "error") statusRef.current?.focus();
  }, [status.kind]);

  if (status.kind === "success") {
    return (
      <div className="form-success" role="status" tabIndex={-1} ref={statusRef}>
        <span className="check">
          <Check />
        </span>
        <h3>Thank you{status.name ? `, ${status.name}` : ""}. Your enquiry is with us.</h3>
        <p>
          We&rsquo;ve received your requirement for <strong>{status.product}</strong>. Our team will review it and reply
          to <strong>{status.email}</strong>.
        </p>
        <p className="ref">Reference: {status.reference}</p>
        <button type="button" className="link-arrow" onClick={() => setStatus({ kind: "idle" })}>
          Send another enquiry <ArrowRight />
        </button>
      </div>
    );
  }

  const field = (name: EnquiryField) => ({
    id: id(name),
    name,
    value: values[name],
    onChange,
    onBlur,
    className: "input",
    maxLength: FIELD_LIMITS[name].max,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? id(`${name}-error`) : undefined,
  });

  const label = (name: EnquiryField, text: string) => (
    <label htmlFor={id(name)}>
      {text}
      {FIELD_LIMITS[name].required ? (
        <span className="req" aria-hidden="true">
          *
        </span>
      ) : (
        <span className="opt">(optional)</span>
      )}
    </label>
  );

  const error = (name: EnquiryField) =>
    errors[name] ? (
      <span className="field-error" id={id(`${name}-error`)}>
        {errors[name]}
      </span>
    ) : null;

  const product = (
    <div className="field span-2" key="product">
      {label("product", "Product Required")}
      <input
        {...field("product")}
        ref={productRef}
        type="text"
        placeholder="e.g. basmati rice"
        autoComplete="off"
        required
      />
      {error("product")}
    </div>
  );

  const fullName = (
    <div className="field" key="fullName">
      {label("fullName", "Full Name")}
      <input {...field("fullName")} type="text" autoComplete="name" placeholder="Your name" required />
      {error("fullName")}
    </div>
  );

  const phone = (
    <div className="field" key="phone">
      {label("phone", "Phone Number")}
      <input
        {...field("phone")}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="With country code, e.g. +44"
        required
      />
      {error("phone")}
    </div>
  );

  const email = (
    <div className="field" key="email">
      {label("email", "Email")}
      <input
        {...field("email")}
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        placeholder="name@company.com"
        required
      />
      {error("email")}
    </div>
  );

  const country = (
    <div className="field" key="country">
      {label("country", "Country")}
      <select
        {...field("country")}
        autoComplete="country-name"
        required
        onPointerDown={loadCountries}
        onKeyDown={loadCountries}
      >
        <option value="" disabled>
          Select country
        </option>
        {countriesReady || values.country
          ? COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))
          : null}
      </select>
      {error("country")}
    </div>
  );

  const submitting = status.kind === "submitting";

  const submit = (
    <div className="form-actions" key="actions">
      <button type="submit" className={variant === "quick" ? "btn btn-block" : "btn btn-block"} disabled={submitting}>
        {submitting ? (
          <>
            <span className="spinner" aria-hidden="true" /> Sending…
          </>
        ) : (
          <>
            {variant === "quick" ? "Send Enquiry" : "Submit Business Enquiry"}
            <ArrowRight className="arrow" />
          </>
        )}
      </button>
    </div>
  );

  return (
    <form
      ref={formRef}
      className={`form form--${variant}`}
      onSubmit={onSubmit}
      onFocusCapture={loadCountries}
      noValidate
      aria-label={variant === "quick" ? "Quick buyer enquiry" : "Business enquiry"}
    >
      {/* Honeypot for bots: hidden from people and assistive tech. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} />
      </div>

      {variant === "quick" ? (
        <div className="form-grid">
          {product}
          {fullName}
          {phone}
          {email}
          {country}
          {submit}
        </div>
      ) : (
        <>
          <div className="form-grid">
            {fullName}
            {phone}
            {email}
            {country}
            {product}
            <div className="field span-2">
              {label("message", "Additional Requirements")}
              <textarea
                {...field("message")}
                rows={3}
                placeholder="Quantity, specifications, packaging, delivery port, timeline…"
              />
              {error("message")}
            </div>
          </div>
          {submit}
        </>
      )}

      <div aria-live="polite">
        {status.kind === "error" && (
          <div className="form-status error" role="alert" tabIndex={-1} ref={statusRef}>
            <Alert />
            <span>
              {status.message}
              {contactEmail && (
                <>
                  {" "}
                  You can also email us at <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
                </>
              )}
            </span>
          </div>
        )}
      </div>

      <p className="form-note">
        We use your details only to respond to this enquiry. See our <a href="/privacy">privacy notice</a>.
      </p>
    </form>
  );
}
