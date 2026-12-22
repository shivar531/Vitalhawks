import { useState } from "react";
import { FiCheck } from "react-icons/fi";
import { Link } from "react-router-dom";
import { PACKS, PRICE_INR, formatPrice, formatTotal, formatSaving, useCurrency } from "../utils/pricing";
import CurrencyToggle from "./CurrencyToggle";

// Three packs; the per-lead price drops with volume (see utils/pricing.js).
const REGIONS = [
  { key: "india", label: "India contacts", note: "Decision-makers at companies in India" },
  { key: "international", label: "International contacts", note: "Decision-makers outside India - US, UK, UAE and more" },
];

const features = [
  "Direct mobile number per lead",
  "Work email per lead",
  "Custom role, industry and location filter",
  "Lead scoring based on your business, with buying-intent signals",
  "CRM-ready CSV, easy to upload to HubSpot, Salesforce, Zoho and more",
  "Delivered within 48 hours",
];

export default function PricingSection() {
  const [currency, setCurrency] = useCurrency();
  const [region, setRegion] = useState("india");
  const active = REGIONS.find((r) => r.key === region);

  return (
    <section className="bg-[#050507] text-white px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="mb-8 lg:mb-12">
          <p className="text-xs tracking-[0.35em] text-purple-400 mb-4">PACKS</p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-4">
            Choose your list size
          </h2>

          <p className="text-gray-400 max-w-2xl">
            Every lead includes a verified mobile number and work email.
            95% accurate at delivery. Every wrong mobile number replaced free.
            The more leads you order, the less each one costs.
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-6">
            {/* Region switch */}
            <div
              role="group"
              aria-label="Where your contacts are"
              className="inline-flex items-center rounded-full border border-white/10 bg-white/5 p-1 text-sm"
            >
              {REGIONS.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => setRegion(r.key)}
                  aria-pressed={region === r.key}
                  className={`px-4 py-1.5 rounded-full transition ${
                    region === r.key
                      ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <CurrencyToggle currency={currency} setCurrency={setCurrency} />
          </div>

          <p className="text-sm text-gray-500 mt-3">{active.note}</p>
        </div>

        {/* PACKS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PACKS.map((pack) => {
            const perLeadInr = pack.inr[region];
            const baseInr = PRICE_INR[region];
            const hasSaving = perLeadInr < baseInr;
            return (
              <div
                key={pack.name}
                className={`relative rounded-2xl border p-6 lg:p-8 bg-[#0b0b12] ${
                  pack.popular
                    ? "border-purple-500 shadow-[0_0_30px_rgba(124,58,237,0.3)]"
                    : "border-white/10"
                }`}
              >
                {pack.popular && (
                  <span className="absolute -top-3 left-6 bg-purple-500 text-white text-xs px-3 py-1 rounded-full">
                    Most popular
                  </span>
                )}

                <p className="text-xs text-gray-500 tracking-widest mb-4 uppercase">{pack.name}</p>

                <h3 className="text-4xl font-light text-white mb-2">
                  {pack.leads.toLocaleString("en-US")}
                  <span className="text-sm text-gray-400 ml-2">leads</span>
                </h3>

                <p className="text-2xl text-white font-medium">
                  {formatTotal(currency, perLeadInr, pack.leads)}
                </p>

                <p className="text-sm text-gray-400 mb-2">
                  {formatPrice(currency, perLeadInr)} per verified lead
                </p>

                <p className={`text-sm mb-6 ${hasSaving ? "text-green-400" : "text-gray-500"}`}>
                  {hasSaving
                    ? `Save ${formatSaving(currency, baseInr, perLeadInr, pack.leads)}`
                    : "Standard per-lead price"}
                </p>

                <div className="border-t border-white/10 mb-6"></div>

                <ul className="space-y-3 text-sm text-gray-300">
                  <li className="flex items-start gap-2">
                    <FiCheck className="text-green-400 shrink-0 mt-0.5" />
                    {pack.leads.toLocaleString("en-US")} verified contacts
                  </li>
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <FiCheck className="text-green-400 shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                  <li className="flex items-start gap-2 text-green-400">
                    <FiCheck className="shrink-0 mt-0.5" />
                    95% accurate at delivery
                  </li>
                  <li className="flex items-start gap-2 text-green-400">
                    <FiCheck className="shrink-0 mt-0.5" />
                    Every wrong mobile number replaced free
                  </li>
                </ul>

                <Link to={`/Contact?plan=${encodeURIComponent(`${pack.name} - ${active.label}`)}`}>
                  <button
                    className={`mt-8 w-full py-3 rounded-lg transition ${
                      pack.popular
                        ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white"
                        : "border border-white/10 text-gray-300 hover:text-white hover:border-white/30"
                    }`}
                  >
                    Get started
                  </button>
                </Link>
              </div>
            );
          })}
        </div>

        {/* FOOTER */}
        <p className="text-center text-gray-500 text-sm mt-10">
          All prices in {currency === "INR" ? "Indian rupees (INR)" : "US dollars (USD)"} · Savings compared with the standard per-lead price · Free replacement applies to mobile numbers
        </p>

      </div>
    </section>
  );
}
