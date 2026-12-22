import React from "react";
import AlternativeLayout from "./AlternativeLayout";

const data = {
  competitor: "Hunter",
  path: "/hunter-alternative",
  title: "Hunter Alternative | Verified Direct Mobiles at $1.25 a Lead",
  description:
    "A done-for-you Hunter alternative: direct mobile numbers of decision-makers, hand-verified, with work emails. Wrong mobiles replaced free; US mobiles DNC-checked. Test 10 free leads.",
  heroSub:
    "How often does a best-guess email from a domain reach the person who actually decides? Hunter is a fast, clean way to find email patterns. If you need named decision-makers with direct mobile numbers, a done-for-you list may fit better.",
  fairPlay:
    "Hunter.io does one thing very well: given a company domain, it finds and verifies likely email addresses, and it does so quickly with a generous free tier and a simple interface. For a lightweight, self-serve way to find and check work emails at known companies, it's an excellent tool.",
  stayIf:
    "you already know exactly which companies you're targeting, email is your only channel, and a verified best-guess work email is all you need from each account.",
  table: [
    { label: "What you buy", them: "An email-finder and verifier tool", us: "A finished, verified contact list" },
    { label: "Who builds the list", them: "You, domain by domain", us: "Our research team, from your brief" },
    { label: "What you get per contact", them: "A work email (pattern-based)", us: "Verified work email + direct mobile number" },
    { label: "Finding the right person", them: "You still decide who to target", us: "We identify the right decision-makers for you" },
    { label: "Accuracy guarantee", them: "See Hunter's current terms", us: "95% at delivery - wrong mobile numbers replaced free on paid plans" },
    { label: "Verification", them: "Automated email verification", us: "Checked by a person before every delivery" },
    { label: "Direct mobiles", them: "Email-only; no direct mobile numbers", us: "Direct mobile on every contact, hand-verified" },
    { label: "Best suited to", them: "Self-serve email finding at known companies", us: "Multi-channel lists with mobiles, done for you" },
  ],
  tableNote:
    "Hunter.io details reflect the vendor's publicly published plans and widely reported product behaviour. Hunter publishes transparent self-serve pricing - check their site for current figures, as plans change.",
  asOf: "August 2026",
  themPrice: "From $34 a month billed yearly; email only, no phone numbers listed",
  pricing: {
    sourceUrl: "https://hunter.io/pricing",
    checked: "12 December 2026",
    points: [
      "Hunter has Free, Starter, Growth, Scale and Enterprise plans.",
      "Starter is $49 a month ($34 billed yearly) with 2,000 credits, Growth is $149 ($104 yearly) with 10,000, and Scale is $299 ($209 yearly) with 25,000.",
      "Hunter's pricing page covers finding and verifying email addresses. It does not mention phone numbers.",
    ],
    perContact:
      "So Hunter is an email tool. If you want to call decision-makers, you need the mobile numbers from somewhere else.",
  },
  faqs: [
    {
      q: "Is VitalHawks a replacement for Hunter?",
      a: "Only partly — Hunter finds and verifies emails from domains you supply; we deliver finished lists of the right decision-makers with both emails and direct mobiles. If email at known companies is all you need, Hunter is great. If you need the right people and phone numbers, that's us.",
    },
    {
      q: "Do you provide phone numbers, not just emails?",
      a: "Yes — that's a key difference. Every contact includes a verified direct mobile number alongside the work email. Hunter is email-only.",
    },
    {
      q: "Do I need a subscription?",
      a: "No. There's no subscription, no seats, and no credits. You pay per verified contact on the list you asked for.",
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

export default function HunterAlternative() {
  return <AlternativeLayout data={data} />;
}
