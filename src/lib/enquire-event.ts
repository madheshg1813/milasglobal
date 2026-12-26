/**
 * Fired by every link that opens the enquiry popup (src/scripts/site.ts), with the product to prefill.
 * The last product is also kept on `window`, in case the link is clicked before the form island has loaded.
 */
export const ENQUIRE_EVENT = "milas:enquire";
export type EnquireDetail = { product?: string };

declare global {
  interface Window {
    milasPendingEnquiry?: EnquireDetail;
  }
}
