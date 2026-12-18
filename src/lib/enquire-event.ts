/**
 * Fired by "Enquire" / "Request a Product" links (src/scripts/site.ts) to prefill the main form.
 * The last product is also kept on `window`, in case the link is clicked before the form island has loaded.
 */
export const ENQUIRE_EVENT = "milas:enquire";
export type EnquireDetail = { product?: string };

declare global {
  interface Window {
    milasPendingEnquiry?: EnquireDetail;
  }
}
