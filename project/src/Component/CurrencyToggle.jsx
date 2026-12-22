import React from "react";
import { CURRENCIES } from "../utils/pricing";

// INR / USD switch. Pass the [currency, setCurrency] pair from useCurrency().
export default function CurrencyToggle({ currency, setCurrency, className = "" }) {
  return (
    <div
      role="group"
      aria-label="Show prices in"
      className={`inline-flex items-center rounded-full border border-white/10 bg-white/5 p-1 text-sm ${className}`}
    >
      {CURRENCIES.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => setCurrency(c)}
          aria-pressed={currency === c}
          className={`px-4 py-1.5 rounded-full transition ${
            currency === c
              ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white"
              : "text-gray-400 hover:text-white"
          }`}
        >
          {c === "INR" ? "₹ INR" : "$ USD"}
        </button>
      ))}
    </div>
  );
}
