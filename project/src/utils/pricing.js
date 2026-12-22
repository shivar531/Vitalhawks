import { useEffect, useState } from "react";

// Single source of truth for VitalHawks lead prices.
// Each lead = direct mobile number + verified work email.
//   India contacts:          Rs 24 per lead
//   International contacts:  Rs 30 per lead
// USD prices are a conversion at USD_RATE (rupees per US dollar),
// rounded to the cent. Update USD_RATE here and every price on the
// site follows.
export const PRICE_INR = { india: 24, international: 30 };
export const USD_RATE = 90;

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
