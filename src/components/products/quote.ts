import { getCategory, type Product } from "@/data/products";

export type Quote = { topic: string; product: string };

export const QUOTE_EVENT = "enquiry:select";
export const QUOTE_STORAGE_KEY = "enquiry:selected";

// Fills the enquiry form. Returns false when the form is on another page,
// so the caller has to navigate to it.
export function requestQuote(product: Product): boolean {
  const detail: Quote = { topic: getCategory(product.category)?.name ?? "Other", product: product.name };
  const form = document.getElementById("enquiry");

  if (!form) {
    sessionStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(detail));
    return false;
  }

  window.dispatchEvent(new CustomEvent(QUOTE_EVENT, { detail }));
  form.scrollIntoView({ behavior: "smooth" });
  return true;
}
