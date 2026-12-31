import React from "react";
import { useLocation } from "react-router-dom";

// Pages about India or an Indian city: the line adds the other countries.
const INDIA_PAGES = [
  "b2b-database-provider-india", "company-database-india", "cxo-database-india", "dun-and-bradstreet-alternative",
  "database-provider-bangalore", "database-provider-delhi-ncr", "database-provider-mumbai",
  "business-insurance-leads",
];

// Other pages whose opening text does not name the countries we cover.
const ALL_COUNTRIES_PAGES = [
  "samplelist", "b2b-calling-data", "business-email-list",
  "adapt-io-alternative", "ampliz-alternative", "apollo-alternative", "clay-alternative",
  "clearbit-alternative", "cognism-alternative", "denave-alternative", "hunter-alternative",
  "kaspr-alternative", "lusha-alternative", "rocketreach-alternative", "seamless-ai-alternative",
  "signalhire-alternative", "snov-io-alternative", "uplead-alternative", "zoominfo-alternative",
];

// The line shown above the main heading on every database page.
export default function SixLayerTag() {
  const page = useLocation().pathname.replace(/^\/|\/$/g, "").toLowerCase();
  const countries = INDIA_PAGES.includes(page)
    ? "We also provide contacts in the US, UK and UAE"
    : ALL_COUNTRIES_PAGES.includes(page)
      ? "Contacts in India, the US, UK and UAE"
      : "";
  return (
    <>
    <p className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-line bg-tint px-4 py-2 text-sm font-medium text-ink">
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-ok shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.800-7-5.500-7-10V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
      6 layers of verification by our team
    </p>
    {countries && <p className="mb-5 text-base font-medium text-ink">{countries}</p>}
    </>
  );
}
