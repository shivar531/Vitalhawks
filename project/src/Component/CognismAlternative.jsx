import React from "react";
import AlternativeLayout from "./AlternativeLayout";

const data = {
  competitor: "Cognism",
  path: "/cognism-alternative",
  title: "Cognism Alternative | Verified Direct Mobiles at $1.25 a Lead",
  description:
    "A done-for-you Cognism alternative: direct mobile numbers of decision-makers, hand-verified, with work emails. Wrong mobiles replaced free; US mobiles DNC-checked. Test 10 free leads.",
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
    { label: "Accuracy guarantee", them: "See Cognism's current terms", us: "95% at delivery - wrong mobile numbers replaced free on paid plans" },
    { label: "Verification", them: "Phone-verified at database scale", us: "Checked by a person before every delivery" },
    { label: "Turnaround", them: "Instant export, then your team refines it", us: "List in your inbox within 48 hours" },
    { label: "Direct mobiles", them: "Phone-verified data on a self-serve platform", us: "Direct mobile on every contact, hand-verified per brief" },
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
      a: "Cognism compiles and phone-verifies data at global scale, served through a self-serve platform. Our lists are researched per brief and verified by hand, with a focus on the right decision-makers and direct mobile numbers. Different model, different strengths.",
    },
    {
      q: "Do I need an annual contract?",
      a: "No. There's no annual seat, no subscription and no credits. You pay per verified contact on the list you asked for.",
    },
    {
      q: "How accurate is the data?",
      a: "We guarantee 95% accuracy at delivery. Every contact, with its direct mobile number and work email, is researched and checked by a person on our team before the list is sent, not matched automatically by a tool. You can judge the accuracy yourself first: ask for 10 free verified leads from your own segment.",
    },
    {
      q: "How fast is delivery?",
      a: "Send us your brief and your list is in your inbox within 48 hours. We sustain 500–600 verified contacts a day when you need volume.",
    },
  ],
};

export default function CognismAlternative() {
  return <AlternativeLayout data={data} />;
}
