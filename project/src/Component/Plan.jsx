import { FiCheck } from "react-icons/fi";
import { Link } from "react-router-dom";
import { PRICE_INR, formatPrice, useCurrency } from "../utils/pricing";
import CurrencyToggle from "./CurrencyToggle";

// One flat price per lead, no volume tiers (see utils/pricing.js):
// Rs 24 for contacts in India, Rs 30 for international contacts.
const options = [
  {
    key: "india",
    name: "India contacts",
    inr: PRICE_INR.india,
    note: "Decision-makers at companies in India",
    featured: true,
  },
  {
    key: "international",
    name: "International contacts",
    inr: PRICE_INR.international,
    note: "Decision-makers outside India - US, UK, UAE and more",
    featured: false,
  },
];

const features = [
  "Direct mobile number per lead",
  "Work email per lead",
  "Custom role, industry and location filter",
  "Delivered within 48 hours",
];

export default function PricingSection() {
  const [currency, setCurrency] = useCurrency();

  return (
    <section className="bg-[#050507] text-white px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="mb-8 lg:mb-12">
          <p className="text-xs tracking-[0.35em] text-purple-400 mb-4">PRICING</p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-4">
            One flat price per lead
          </h2>

          <p className="text-gray-400 max-w-2xl">
            Every lead includes a verified mobile number and work email.
            95% accurate at delivery. Every wrong mobile number replaced free.
          </p>

          <CurrencyToggle currency={currency} setCurrency={setCurrency} className="mt-6" />
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {options.map((o) => (
            <div
              key={o.key}
              className={`relative rounded-2xl border p-6 lg:p-8 bg-[#0b0b12] ${
                o.featured
                  ? "border-purple-500 shadow-[0_0_30px_rgba(124,58,237,0.3)]"
                  : "border-white/10"
              }`}
            >
              <p className="text-xs text-gray-500 tracking-widest mb-4 uppercase">{o.name}</p>

              <h3 className="text-5xl font-light text-white mb-1">
                {formatPrice(currency, o.inr)}
                <span className="text-sm text-gray-400 ml-2">per verified lead</span>
              </h3>

              <p className="text-sm text-gray-400 mb-6">{o.note}</p>

              <div className="border-t border-white/10 mb-6"></div>

              <ul className="space-y-3 text-sm text-gray-300">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <FiCheck className="text-green-400" />
                    {f}
                  </li>
                ))}
                <li className="flex items-center gap-2 text-green-400">
                  <FiCheck />
                  95% accurate at delivery
                </li>
                <li className="flex items-center gap-2 text-green-400">
                  <FiCheck />
                  Every wrong mobile number replaced free
                </li>
              </ul>

              <Link to={`/Contact?plan=${encodeURIComponent(o.name)}`}>
                <button
                  className={`mt-8 w-full py-3 rounded-lg transition ${
                    o.featured
                      ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white"
                      : "border border-white/10 text-gray-300 hover:text-white hover:border-white/30"
                  }`}
                >
                  Get started
                </button>
              </Link>
            </div>
          ))}
        </div>

        {/* FOOTER */}
        <p className="text-center text-gray-500 text-sm mt-10">
          All prices in {currency === "INR" ? "Indian rupees (INR)" : "US dollars (USD)"} · Free replacement applies to mobile numbers
        </p>

      </div>
    </section>
  );
}
