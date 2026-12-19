import React from "react";
import AlternativeLayout from "./AlternativeLayout";

const data = {
  competitor: "RocketReach",
  path: "/rocketreach-alternative",
  title: "RocketReach Alternative | Verified Direct Mobiles at $1.25 a Lead",
  description:
    "A done-for-you RocketReach alternative: direct mobile numbers of decision-makers, hand-verified, with work emails. Wrong mobiles replaced free; US mobiles DNC-checked. Test 10 free leads.",
  heroSub:
    "Is a big profile count helping if the number doesn't ring through to the decision-maker? RocketReach is a solid lookup tool with transparent pricing and broad coverage. Reaching decision-makers on a mobile that connects is a different job.",
  fairPlay:
    "RocketReach has one of the largest profile databases in the category and the most transparent, self-serve pricing in the market — no sales calls, no quotes, published tiers you can read before you buy. For individuals and small teams doing profile lookups, that clarity is a real advantage.",
  stayIf:
    "you want a large self-serve profile database with published pricing, your lookups are ad-hoc rather than list-based, and your targets are concentrated in North America.",
  table: [
    { label: "What you buy", them: "Software subscription - profile lookups", us: "A finished, verified contact list" },
    { label: "Who builds the list", them: "Your team, using search and lookups", us: "Our research team, from your brief" },
    { label: "Pricing model", them: "Published self-serve tiers with lookup allowances; phone access on higher plans", us: "Per verified contact - no allowances, no seats" },
    { label: "Pricing transparency", them: "Published openly - no sales call needed", us: "Flat per-contact rate, quoted upfront" },
    { label: "Accuracy guarantee", them: "See RocketReach's current terms", us: "95% at delivery - wrong mobile numbers replaced free" },
    { label: "Verification", them: "Platform-verified at database scale", us: "Checked by a person before every delivery" },
    { label: "Turnaround", them: "Instant per lookup", us: "List in your inbox within 48 hours" },
    { label: "Best suited to", them: "Broad profile lookups, self-serve", us: "Verified lists with direct mobiles, done for you" },
  ],
  tableNote:
    "RocketReach details reflect the vendor's publicly published plans, including its documented tier structure where phone number access sits on higher plans. RocketReach publishes pricing openly - check their site for current figures.",
  asOf: "July 2026",
  themPrice: "Phone numbers start on Pro + Phone: $75 a month billed yearly ($899 a year)",
  pricing: {
    sourceUrl: "https://rocketreach.co/pricing",
    checked: "19 December 2026",
    points: [
      "RocketReach's Essentials plan, $33 a month billed yearly, does not include phone numbers.",
      "Phone numbers start on Pro + Phone, at $75 a month billed yearly ($899 a year) or $119 billed monthly. Ultimate + Phone is $142 a month billed yearly or $209 billed monthly.",
      "On annual billing, the + Phone plans are capped by exports: 3,600 a year on Pro + Phone and 20,000 a year on Ultimate + Phone.",
      "On monthly billing, Pro + Phone includes 250 lookups a month and Ultimate + Phone 1,000. Team plans are priced per seat, and Enterprise is custom.",
    ],
    perContact:
      "So to get mobile numbers you need a + Phone plan, and your team still runs each lookup and checks the result.",
  },
  faqs: [
    {
      q: "Why consider an alternative for direct mobiles?",
      a: "Lookup tools are built for breadth of profiles, and your team still runs each lookup and checks whether the number reaches the right person. If direct mobiles drive your outreach, we verify every one by hand before delivery.",
    },
    {
      q: "How is your model different?",
      a: "RocketReach sells lookup allowances you spend yourself. We deliver a finished, hand-verified list built to your brief. You do no searching, no filtering, no cleaning.",
    },
    {
      q: "Do phone numbers cost extra?",
      a: "No. Direct mobile numbers plus verified work emails come on every contact as standard — not gated behind a higher tier.",
    },
    {
      q: "What if the data is wrong?",
      a: "We guarantee 95% accuracy at delivery. On paid plans, any direct mobile number that turns out to be wrong is replaced free. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
    },
    {
      q: "Can you deliver at volume?",
      a: "Yes — 500–600 hand-verified contacts a day, sustained. We ran exactly that for three consecutive weeks for a leading marketplace.",
    },
  ],
};

export default function RocketReachAlternative() {
  return <AlternativeLayout data={data} />;
}
