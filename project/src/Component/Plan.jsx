import { useState } from "react";
import { FiCheck, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import { PACKS, PRICE_INR, DAILY_CAPACITY, deliveryDays, formatPrice, formatTotal, formatSaving, useCurrency } from "../utils/pricing";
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
  "Lead scoring based on your business",
  "Buying-intent signals, so you know who to call first",
  "CRM-ready CSV, easy to upload to HubSpot, Salesforce, Zoho and more",
];

// "How we're different": the work a team does itself with a data tool,
// next to what we hand over. Only claims already made elsewhere on the site.
const backendWork = [
  {
    diy: "Search the database and export contacts, credit by credit",
    us: "You send one brief: roles, industry, company size, location",
  },
  {
    diy: "Check which mobile numbers and emails actually work",
    us: "Every mobile number and email is verified by our team before delivery",
  },
  {
    diy: "Remove duplicates, wrong roles and people who have left",
    us: "Only decision-makers who match your brief make the list",
  },
  {
    diy: "Work out which leads fit your business",
    us: "Leads scored for your business",
  },
  {
    diy: "Guess who might be ready to buy",
    us: "Buying-intent signals, so you know who to call first",
  },
  {
    diy: "Clean and reformat the file before it goes into your CRM",
    us: "A CRM-ready CSV you can upload to HubSpot, Salesforce, Zoho and more",
  },
  {
    diy: "Pay for seats and credits whether or not the numbers connect",
    us: "Pay per verified lead. Wrong mobile numbers replaced free",
  },
];

export default function PricingSection() {
  const [currency, setCurrency] = useCurrency();
  const [region, setRegion] = useState("india");
  const active = REGIONS.find((r) => r.key === region);

  return (
    <section className="bg-page text-ink px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="mb-8 lg:mb-12">
          <p className="text-sm text-accent mb-4">Packs</p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4">
            Choose your list size
          </h2>

          <p className="text-soft max-w-2xl">
            Every lead includes a verified mobile number and work email.
            100% accuracy guarantee: every wrong number replaced free.
            The more leads you order, the less each one costs. We research and
            deliver up to {DAILY_CAPACITY.toLocaleString("en-US")} fresh contacts a day.
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-6">
            {/* Region switch */}
            <div
              role="group"
              aria-label="Where your contacts are"
              className="inline-flex items-center rounded-full border border-line bg-surface p-1 text-sm"
            >
              {REGIONS.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => setRegion(r.key)}
                  aria-pressed={region === r.key}
                  className={`px-4 py-1.5 rounded-full transition ${
                    region === r.key
                      ? "bg-call hover:bg-call-deep text-white"
                      : "text-soft hover:text-white"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <CurrencyToggle currency={currency} setCurrency={setCurrency} />
          </div>

          <p className="text-sm text-mute mt-3">{active.note}</p>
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
                className={`relative rounded-2xl border p-6 lg:p-8 bg-surface ${
                  pack.popular
                    ? "border-accent "
                    : "border-line"
                }`}
              >
                {pack.popular && (
                  <span className="absolute -top-3 left-6 bg-accent text-white text-xs px-3 py-1 rounded-full">
                    Most popular
                  </span>
                )}

                <p className="text-xs text-mute mb-4 ">{pack.name}</p>

                <h3 className="text-4xl text-ink mb-2">
                  {pack.leads.toLocaleString("en-US")}
                  <span className="text-sm text-soft ml-2">leads</span>
                </h3>

                <p className="text-2xl text-ink font-medium">
                  {formatTotal(currency, perLeadInr, pack.leads)}
                </p>

                <p className="text-sm text-soft mb-2">
                  {formatPrice(currency, perLeadInr)} per verified lead
                </p>

                <p className={`text-sm mb-6 ${hasSaving ? "text-ok" : "text-mute"}`}>
                  {hasSaving
                    ? `Save ${formatSaving(currency, baseInr, perLeadInr, pack.leads)}`
                    : "Standard per-lead price"}
                </p>

                <div className="border-t border-line mb-6"></div>

                <ul className="space-y-3 text-sm text-soft">
                  <li className="flex items-start gap-2">
                    <FiCheck className="text-ok shrink-0 mt-0.5" />
                    {pack.leads.toLocaleString("en-US")} verified contacts
                  </li>
                  <li className="flex items-start gap-2">
                    <FiCheck className="text-ok shrink-0 mt-0.5" />
                    {deliveryDays(pack.leads) === 1
                      ? "Fresh contacts delivered within 1 day"
                      : `Fresh contacts delivered in ${deliveryDays(pack.leads)} days`}
                  </li>
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <FiCheck className="text-ok shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                  <li className="flex items-start gap-2 text-ok">
                    <FiCheck className="shrink-0 mt-0.5" />
                    100% accuracy guarantee
                  </li>
                  <li className="flex items-start gap-2 text-ok">
                    <FiCheck className="shrink-0 mt-0.5" />
                    Every wrong number replaced free
                  </li>
                </ul>

                <Link to={`/Contact?plan=${encodeURIComponent(`${pack.name} - ${active.label}`)}`}>
                  <button
                    className={`mt-8 w-full py-3 rounded-lg transition ${
                      pack.popular
                        ? "bg-call hover:bg-call-deep text-white"
                        : "border border-line text-soft hover:text-white hover:border-line"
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
        <p className="text-center text-mute text-sm mt-10">
          All prices in {currency === "INR" ? "Indian rupees (INR)" : "US dollars (USD)"} · Savings compared with the standard per-lead price · Free replacement applies to mobile numbers
        </p>

        {/* HOW WE'RE DIFFERENT */}
        <div className="mt-16 lg:mt-24">
          <p className="text-sm text-accent mb-4">How we're different</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4">
            Your team does zero backend work
          </h2>
          <p className="text-soft max-w-2xl mb-8 lg:mb-10">
            With a data tool, your team still has to search, check, clean and sort
            every list before anyone can call. With VitalHawks, you tell us who you
            want to reach, and your reps get a list that is ready to dial.
          </p>

          <div className="overflow-hidden rounded-2xl border border-line">
            <div className="hidden md:grid grid-cols-2 bg-surface text-xs text-soft">
              <div className="px-6 py-4">With a data tool, your team does it</div>
              <div className="px-6 py-4 text-accent">With VitalHawks, we do it for you</div>
            </div>
            <ul className="divide-y divide-line">
              {backendWork.map((row) => (
                <li key={row.diy} className="grid grid-cols-1 md:grid-cols-2">
                  <div className="flex items-start gap-3 px-6 py-4 text-soft">
                    <FiX className="text-mute shrink-0 mt-1" />
                    <span>{row.diy}</span>
                  </div>
                  <div className="flex items-start gap-3 px-6 pb-4 md:py-4 text-ink md:bg-tint">
                    <FiCheck className="text-ok shrink-0 mt-1" />
                    <span>{row.us}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Link
              to="/SampleList"
              className="px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium hover:opacity-90 transition"
            >
              Get 10 free verified leads
            </Link>
            <p className="text-sm text-mute">
              See a ready-to-dial list built to your brief before you pay anything.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
