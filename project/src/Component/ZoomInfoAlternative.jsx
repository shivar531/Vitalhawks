import React from "react";
import AlternativeLayout from "./AlternativeLayout";

const data = {
  competitor: "ZoomInfo",
  path: "/zoominfo-alternative",
  // Fallback only: the live title and description come from scripts/seo-pages.mjs.
  title: "ZoomInfo Alternative: Direct Mobiles at $1.25 | VitalHawks",
  description:
    "A done-for-you ZoomInfo alternative: hand-verified direct mobiles of decision-makers, with work emails. No annual contract, $1.25 a lead. Test 10 free leads.",
  heroSub:
    "Are you paying for intent data and org charts when what your team really uses is the phone numbers? ZoomInfo is the enterprise standard, with the contract to match. If you mainly need accurate contacts, an annual enterprise contract may be more platform than you need.",
  fairPlay:
    "ZoomInfo is the most comprehensive B2B intelligence platform available. Org charts, intent signals, technographics, conversation intelligence and deep CRM integrations — for large enterprise sales orgs running complex, high-ticket cycles, nothing else offers that breadth in one place. If you need all of it, it earns its price.",
  stayIf:
    "you need intent data, org charts and technographics as part of an enterprise GTM stack, your team is large enough to use the platform daily, and your budget is built for an annual enterprise contract.",
  table: [
    { label: "What you buy", them: "Enterprise GTM platform - data, intent, org charts, integrations", us: "A finished, verified contact list" },
    { label: "Who builds the list", them: "Your team, inside the platform", us: "Our research team, from your brief" },
    { label: "Pricing model", them: "Quote from sales, based on licences, features and credit usage", us: "Per verified contact - no contract, no seats" },
    { label: "Commitment", them: "Terms agreed with ZoomInfo's sales team", us: "Order a list when you need one" },
    { label: "Beyond contacts", them: "Intent signals, technographics, conversation intelligence", us: "Contacts only - that's the whole product" },
    { label: "Accuracy guarantee", them: "See ZoomInfo's current terms", us: "95% at delivery - wrong mobile numbers replaced free" },
    { label: "Turnaround", them: "Instant export from the platform", us: "List in your inbox within 48 hours" },
    { label: "Best suited to", them: "Large enterprise GTM teams needing the full stack", us: "Teams who mainly need accurate contacts" },
  ],
  tableNote:
    "ZoomInfo details reflect the vendor's publicly described platform and widely reported commercial model. ZoomInfo pricing is quoted directly by their sales team - contact them for current terms.",
  asOf: "July 2026",
  themPrice: "Not published; quoted by sales based on licences, features and credits",
  pricing: {
    sourceUrl: "https://www.zoominfo.com/pricing",
    checked: "12 December 2026",
    points: [
      "ZoomInfo does not publish prices. Buyers get a quote from its sales team.",
      "Its pricing page says pricing is based on features and functionality, the number of licences, and credit usage.",
      "It also says the cost of credits depends on the depth of information a customer needs, and that payment frequency is agreed with sales.",
    ],
    perContact:
      "Because the price is a quote, ask for the cost per usable contact, not only the platform fee, and compare it with a per-lead price.",
  },
  faqs: [
    {
      q: "Is VitalHawks cheaper than ZoomInfo?",
      a: "We're a different model, so the comparison isn't like-for-like. ZoomInfo prices by quote, based on licences, features and credit usage. We charge per verified contact with no subscription — you spend only on the lists you actually order.",
    },
    {
      q: "What do I give up by not using ZoomInfo?",
      a: "Intent signals, org charts, technographics and the wider GTM platform. If those drive your process, ZoomInfo is the better fit and we'd say so. If what you actually need is accurate contacts with direct mobiles, that's our lane.",
    },
    {
      q: "Do you lock me into a contract?",
      a: "No. No annual contract, no auto-renewal, no seats. Order a list when you need one.",
    },
    {
      q: "How accurate is your data?",
      a: "We guarantee 95% accuracy at delivery. On paid plans, any direct mobile number that turns out to be wrong is replaced free. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
    },
    {
      q: "How fast is delivery?",
      a: "Send us your brief and your list arrives within 48 hours — with sustained delivery of 500–600 verified contacts a day when you need volume.",
    },
  ],
};

export default function ZoomInfoAlternative() {
  return <AlternativeLayout data={data} />;
}
