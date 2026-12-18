import React from "react";
import AlternativeLayout from "./AlternativeLayout";

const data = {
  competitor: "ZoomInfo",
  path: "/zoominfo-alternative",
  title: "ZoomInfo Alternative | Verified Direct Mobiles at $1.25 a Lead",
  description:
    "A done-for-you ZoomInfo alternative: direct mobile numbers of decision-makers, hand-verified, with work emails. Wrong mobiles replaced free; US mobiles DNC-checked. Test 10 free leads.",
  heroSub:
    "Are you paying for intent data and org charts when what your team really uses is the phone numbers? ZoomInfo is the enterprise standard, with the contract to match. If you mainly need accurate contacts, an annual enterprise contract may be more platform than you need.",
  fairPlay:
    "ZoomInfo is the most comprehensive B2B intelligence platform available. Org charts, intent signals, technographics, conversation intelligence and deep CRM integrations — for large enterprise sales orgs running complex, high-ticket cycles, nothing else offers that breadth in one place. If you need all of it, it earns its price.",
  stayIf:
    "you need intent data, org charts and technographics as part of an enterprise GTM stack, your team is large enough to use the platform daily, and your budget is built for an annual enterprise contract.",
  table: [
    { label: "What you buy", them: "Enterprise GTM platform - data, intent, org charts, integrations", us: "A finished, verified contact list" },
    { label: "Who builds the list", them: "Your team, inside the platform", us: "Our research team, from your brief" },
    { label: "Pricing model", them: "Teams packages from $3K per year (published), sized to your team; credits or an unmetered package, unlimited users", us: "Per verified contact - no contract, no seats" },
    { label: "Commitment", them: "Terms agreed with ZoomInfo's sales team", us: "Order a list when you need one" },
    { label: "Beyond contacts", them: "Intent signals, technographics, conversation intelligence", us: "Contacts only - that's the whole product" },
    { label: "Accuracy guarantee", them: "See ZoomInfo's current terms", us: "95% at delivery - wrong mobile numbers replaced free" },
    { label: "Turnaround", them: "Instant export from the platform", us: "List in your inbox within 48 hours" },
    { label: "Best suited to", them: "Large enterprise GTM teams needing the full stack", us: "Teams who mainly need accurate contacts" },
  ],
  tableNote:
    "ZoomInfo details reflect the vendor's own pricing FAQ (zoominfo.com/faqs/pricing, checked 17 December 2026) and its publicly described platform. Your actual ZoomInfo price is a quote from its sales team - contact them for current terms.",
  asOf: "December 2026",
  themPrice: "Teams packages from $3K per year, then a quote sized to your team",
  pricing: {
    sourceUrl: "https://www.zoominfo.com/faqs/pricing",
    checked: "17 December 2026",
    points: [
      "ZoomInfo's pricing FAQ says Teams packages start at $3K per year. There is no single monthly price: each package is sized to your team, and your actual price is a quote.",
      "Under its GTM One packaging, users are unlimited. You buy ZoomInfo credits for the contacts and companies you add, and Workflow credits for work it does for you.",
      "You can choose a credit package, where you commit to a number of credits, or an unmetered package. You pay for a record once, then can view, update and sync it free for 12 months.",
    ],
    perContact:
      "Because the price is a quote, ask for the total per year and how many credits one contact with a mobile number uses, then compare the cost per usable contact with a per-lead price.",
    guide: { to: "/zoominfo-pricing", label: "how much ZoomInfo costs in 2026" },
  },
  faqs: [
    {
      q: "Is VitalHawks cheaper than ZoomInfo?",
      a: "Not always, and the two aren't like-for-like. ZoomInfo's pricing FAQ (checked 17 December 2026) says Teams packages start at $3K per year, sized to your team, with credits or an unmetered package. A 3,000-lead VitalHawks order is $3,750 ($1.25 per lead), which is more than that starting price. The difference is what you get: a year of platform access your team uses to find contacts, versus 3,000 contacts already found and checked by hand, each with a direct mobile number. We charge per verified contact with no subscription, so you spend only on the lists you order.",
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
