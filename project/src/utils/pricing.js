import { useEffect, useState } from "react";

// Single source of truth for VitalHawks lead prices.
// Each lead = direct mobile number + verified work email.
//   India contacts:          Rs 29 per lead (Rs 26 at 5,000, Rs 24 at 10,000)
//   International contacts:  Rs 36 per lead (Rs 34 at 5,000, Rs 32 at 10,000)
// USD prices are a conversion at USD_RATE (rupees per US dollar),
// rounded to the cent. Update USD_RATE here and every price on the
// site follows.
export const PRICE_INR = { india: 29, international: 36 };

// Packs: per-lead price drops with volume. 1,000 leads is the base price.
export const PACKS = [
  { name: "Starter", leads: 1000, inr: { india: 29, international: 36 } },
  { name: "Growth", leads: 5000, inr: { india: 26, international: 34 }, popular: true },
  { name: "Scale", leads: 10000, inr: { india: 24, international: 32 } },
];
export const USD_RATE = 90;

// Delivery capacity: freshly researched contacts delivered per day.
export const DAILY_CAPACITY = 2000;
export function deliveryDays(leads) {
  return Math.max(1, Math.ceil(leads / DAILY_CAPACITY));
}

export const CURRENCIES = ["INR", "USD"];
const STORAGE_KEY = "vh-currency";
const EVENT = "vh-currency-change";

export function priceIn(currency, inr) {
  return currency === "USD" ? Math.round((inr / USD_RATE) * 100) / 100 : inr;
}

export function formatPrice(currency, inr, { decimals } = {}) {
  const value = priceIn(currency, inr);
  if (currency === "USD") {
    const d = decimals ?? (value >= 100 ? 0 : 2);
    return "$" + value.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  return "₹" + value.toLocaleString("en-IN", { maximumFractionDigits: 0 });
}

// Total for a plan: per-lead price (already rounded) x number of leads,
// so totals always match the per-lead price shown next to them.
export function formatTotal(currency, inrPerLead, leads) {
  const perLead = priceIn(currency, inrPerLead);
  const total = Math.round(perLead * leads * 100) / 100;
  return currency === "USD"
    ? "$" + total.toLocaleString("en-US", { maximumFractionDigits: 0 })
    : "₹" + total.toLocaleString("en-IN", { maximumFractionDigits: 0 });
}

function readStored() {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return CURRENCIES.includes(v) ? v : null;
  } catch {
    return null;
  }
}

// Shared currency choice: defaults to INR, remembered per visitor, and
// kept in sync across every component that uses it on the page.
export function useCurrency() {
  const [currency, setCurrencyState] = useState("INR");

  useEffect(() => {
    const stored = readStored();
    if (stored) setCurrencyState(stored);
    const onChange = (e) => setCurrencyState(e.detail);
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
  }, []);

  const setCurrency = (next) => {
    if (!CURRENCIES.includes(next)) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable - choice lasts for this page view */
    }
    window.dispatchEvent(new CustomEvent(EVENT, { detail: next }));
  };

  return [currency, setCurrency];
}

// Saving on a pack versus buying the same number of leads at the base price,
// worked out from the rounded per-lead prices shown on the page.
export function formatSaving(currency, baseInr, packInr, leads) {
  const diff = priceIn(currency, baseInr) - priceIn(currency, packInr);
  const saving = Math.round(diff * leads * 100) / 100;
  return currency === "USD"
    ? "$" + saving.toLocaleString("en-US", { maximumFractionDigits: 0 })
    : "₹" + saving.toLocaleString("en-IN", { maximumFractionDigits: 0 });
}
