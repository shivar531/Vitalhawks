import React from "react";
import AlternativeLayout from "./AlternativeLayout";

const data = {
  competitor: "Clearbit",
  path: "/clearbit-alternative",
  title: "Clearbit Alternative | Verified Direct Mobiles at $0.40 a Lead",
  description:
    "A done-for-you Clearbit alternative: direct mobile numbers of decision-makers, verified by our team. Wrong mobiles replaced free; US mobiles DNC-checked. Test 10 free leads.",
  heroSub:
    "Do you need to enrich the records you already have, or find new decision-makers you don't have yet? Clearbit is excellent at the first. If you need net-new decision-makers with direct mobile numbers, a done-for-you list may fit better.",
  fairPlay:
    "Clearbit — now part of HubSpot as Breeze Intelligence — is one of the best data-enrichment and activation tools available. It enriches records with firmographic data, reveals anonymous website visitors, and powers real-time lead scoring and routing directly inside your CRM and marketing stack. If your priority is making the data you already collect richer and more actionable, it's a genuinely strong product.",
  stayIf:
    "your priority is enriching and scoring inbound leads inside HubSpot, the contacts you care about mostly already exist in your system and just need cleaning, and your targets are largely US or global.",
  table: [
    { label: "What you buy", them: "Enrichment & data-activation software, now part of HubSpot", us: "A finished, verified contact list" },
    { label: "Who builds the list", them: "Your team, via enrichment and filters", us: "Our research team, from your brief" },
    { label: "Pricing model", them: "Platform subscription, often enterprise-tier", us: "Per verified contact - no subscription, no seats" },
    { label: "Net-new contacts", them: "Best when you already have records to enrich", us: "We source net-new decision-makers from scratch" },
    { label: "Accuracy guarantee", them: "See Clearbit/HubSpot current terms", us: "100% accuracy guarantee - every wrong number replaced free" },
    { label: "Verification", them: "Automated enrichment at scale", us: "Verified by our team before every delivery" },
    { label: "Direct mobiles", them: "Strong firmographics; direct mobiles thinner", us: "Direct mobile on every contact, verified by our team" },
    { label: "Best suited to", them: "Enriching and routing inbound at scale, in-house", us: "Verified lists with direct mobiles, done for you" },
  ],
  tableNote:
    "Clearbit / Breeze Intelligence details reflect the vendor's publicly published materials and widely reported product behaviour. Clearbit was acquired by HubSpot; features, coverage and pricing may have changed - check HubSpot's site for current figures.",
  asOf: "August 2026",
  faqs: [
    {
      q: "Is VitalHawks a replacement for Clearbit?",
      a: "It depends on what you use Clearbit for. If you use it to enrich and score inbound inside HubSpot, we're not a like-for-like swap. If you use it to find net-new decision-makers with direct dials, a done-for-you list often does that job better — and many teams run both.",
    },
    {
      q: "How is your data different from Clearbit's?",
      a: "Clearbit enriches records at scale through automation, mostly to power workflows on data you already have. Our lists are researched on our own platform and verified by our team for each brief, focused on net-new decision-makers and direct mobile numbers. Different model, different strengths.",
    },
    {
      q: "Do I need a subscription?",
      a: "No. There's no subscription, no seats, and no credits. You pay per verified contact on the list you asked for: $0.40 a lead, down to $0.36 on 10,000 leads.",
    },
    {
      q: "What if the data is wrong?",
      a: "Every list comes with a 100% accuracy guarantee: on paid plans, any direct mobile number that turns out to be wrong is replaced free within 48 hours. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
    },
    {
      q: "How fast is delivery?",
      a: "We deliver up to 2,000 fresh contacts a day, researched for your order rather than pulled from an old database: 1,000 leads within a day, 5,000 in about 3 days and 10,000 in about 5 days.",
    },
  ],
};

export default function ClearbitAlternative() {
  return <AlternativeLayout data={data} />;
}
