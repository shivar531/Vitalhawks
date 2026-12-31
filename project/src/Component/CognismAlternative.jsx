import React from "react";
import AlternativeLayout from "./AlternativeLayout";

const data = {
  competitor: "Cognism",
  path: "/cognism-alternative",
  title: "Cognism Alternative | Verified Direct Mobiles at $0.40 a Lead",
  description:
    "A done-for-you Cognism alternative: direct mobile numbers of decision-makers, verified by our team. Wrong mobiles replaced free; US mobiles DNC-checked. Test 10 free leads.",
  heroSub:
    "Is your team running a data subscription when what you really want is a finished list? Cognism is a serious, compliance-first platform with strong phone-verified data. If you'd rather receive a verified list than operate a tool, a done-for-you service may fit better.",
  fairPlay:
    "Cognism is one of the most respected sales-intelligence platforms in the market. It is known for phone-verified mobile numbers, a strong GDPR and compliance posture, and solid coverage across the US and Europe. For an enterprise that wants a compliant self-serve platform it runs in-house, Cognism is an excellent choice.",
  stayIf:
    "you're an enterprise that wants a compliant, self-serve platform with strong US and European coverage and phone-verified data at scale, operated by your own team on an annual contract.",
  table: [
    { label: "What you buy", them: "Platform subscription - database and phone-verified mobiles", us: "A finished, verified contact list" },
    { label: "Who builds the list", them: "Your team, using filters and credits", us: "Our research team, from your brief" },
    { label: "Pricing model", them: "Annual per-seat subscription, quote-based", us: "Per verified contact - no subscription, no seats" },
    { label: "Free tier", them: "No free plan - demo and trial on request", us: "Free sample list before you order" },
    { label: "Accuracy guarantee", them: "See Cognism's current terms", us: "100% accuracy guarantee - every wrong number replaced free" },
    { label: "Verification", them: "Phone-verified at database scale", us: "Verified by our team before every delivery" },
    { label: "Turnaround", them: "Instant export, then your team refines it", us: "Up to 2,000 fresh contacts delivered a day" },
    { label: "Direct mobiles", them: "Phone-verified data on a self-serve platform", us: "Direct mobile on every contact, verified by our team per brief" },
  ],
  tableNote:
    "Cognism details reflect the vendor's publicly reported product and positioning. Pricing is quote-based - check their site or your rep for current terms, as plans change.",
  asOf: "July 2026",
  themPrice: "Not published; quote based on product, team and usage",
  pricing: {
    sourceUrl: "https://www.cognism.com/pricing",
    checked: "12 December 2026",
    points: [
      "Cognism does not publish prices. Its page says pricing is tailored to the product you need, your team setup and how you use the platform.",
      "Sales Prospecting comes in Standard and Pro packages; both list 5 seats included.",
      "1 credit equals 1 revealed contact. Each seat includes credits, more can be bought, and viewing a contact you already revealed is free.",
    ],
    perContact:
      "Because the price is a quote, divide the total by the contacts your team actually reveals and uses, then compare per contact.",
  },
  faqs: [
    {
      q: "Is VitalHawks a replacement for Cognism?",
      a: "It depends on why you use it. If you subscribed mainly for contact data on decision-makers, VitalHawks can replace that outright. If you rely on Cognism's platform and workflows, many teams keep it and use us for done-for-you lists with verified mobiles.",
    },
    {
      q: "How is your data different from Cognism's?",
      a: "Cognism compiles and phone-verifies data at global scale, served through a self-serve platform. Our lists are researched per brief and verified by our team, with a focus on the right decision-makers and direct mobile numbers. Different model, different strengths.",
    },
    {
      q: "Do I need an annual contract?",
      a: "No. There's no annual seat, no subscription and no credits. You pay per verified contact on the list you asked for: $0.40 a lead, down to $0.36 on 10,000 leads.",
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

export default function CognismAlternative() {
  return <AlternativeLayout data={data} />;
}
