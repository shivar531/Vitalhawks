import React from "react";
import AlternativeLayout from "./AlternativeLayout";

const data = {
  competitor: "Apollo.io",
  path: "/apollo-alternative",
  title: "Apollo.io Alternative | Verified Direct Mobiles at $1.25 a Lead",
  description:
    "A done-for-you Apollo.io alternative: direct mobile numbers of decision-makers, hand-verified, with work emails. Wrong mobiles replaced free; US mobiles DNC-checked. Test 10 free leads.",
  heroSub:
    "How many of the mobile numbers your SDRs pulled from Apollo last month actually reached the right person? Apollo is a strong all-in-one platform. If you need direct mobiles that connect, without burning credits and cleaning exports, a done-for-you list may fit better.",
  fairPlay:
    "Apollo.io is one of the most popular sales platforms in the world, and deservedly so. It combines a very large contact database with sequencing and a dialer in a single subscription, publishes transparent self-serve pricing, and offers a free tier so teams can test before committing. For a team that wants database plus outreach on one bill, it's a sensible default.",
  stayIf:
    "your outbound is mostly email-led, your targets are largely US or Western Europe, and you want data, sequencing and dialling bundled into one subscription your team runs themselves.",
  table: [
    { label: "What you buy", them: "Software subscription - database, sequencing and dialer", us: "A finished, verified contact list" },
    { label: "Who builds the list", them: "Your team, using filters and credits", us: "Our research team, from your brief" },
    { label: "Pricing model", them: "Per-user subscription with credit allowances", us: "Per verified contact - no subscription, no seats" },
    { label: "Free tier", them: "Yes - free plan available to test", us: "Free sample list before you order" },
    { label: "Accuracy guarantee", them: "See Apollo.io's current terms", us: "95% at delivery - wrong mobile numbers replaced free on paid plans" },
    { label: "Verification", them: "Platform-verified at database scale", us: "Checked by a person before every delivery" },
    { label: "Turnaround", them: "Instant export, then your team cleans it", us: "List in your inbox within 48 hours" },
    { label: "Best suited to", them: "Email-led outbound at global scale, run in-house", us: "Verified lists with direct mobiles, done for you" },
  ],
  tableNote:
    "Apollo.io details reflect the vendor's publicly published plans and widely reported product behaviour. Apollo.io publishes transparent self-serve pricing - check their site for current figures, as plans change.",
  asOf: "July 2026",
  themPrice: "Per-user plans with pooled credits; prices not listed on its pricing page",
  pricing: {
    sourceUrl: "https://www.apollo.io/pricing",
    checked: "12 December 2026",
    points: [
      "Apollo sells per-user plans: Free, Basic, Professional and Custom. Its pricing page does not list per-user prices.",
      "Credits are Apollo's currency. Depending on the plan, they pay for emails, phone numbers and other features.",
      "Credits are pooled across the team, granted at the start of each billing cycle, and do not roll over.",
      "The pricing page does not say how many credits a mobile number costs; it points users to the credit settings in their account.",
    ],
    perContact:
      "So the real cost of a mobile number depends on your plan and how your team spends its credit pool. Work it out from your own account before comparing.",
  },
  faqs: [
    {
      q: "How accurate is Apollo's data compared with yours?",
      a: "Accuracy varies by market and by record, and any database goes stale as people change jobs. The fair test is to pull the same segment from Apollo and ask us for 10 free verified leads, then run both through the same email verifier and call the mobile numbers yourself.",
    },
    {
      q: "Is VitalHawks a replacement for Apollo?",
      a: "Not exactly — Apollo is software you operate; VitalHawks is a service that delivers finished lists. Many teams keep a tool like Apollo for sequencing and use us for hand-verified lists with direct mobiles. Others replace it entirely if data was the only reason they subscribed.",
    },
    {
      q: "How is your data different from Apollo's?",
      a: "Apollo's database is compiled at global scale and served through self-serve filters. Our lists are researched on our own platform and verified by hand for each brief, with a focus on the right decision-makers and direct mobile numbers. Different model, different strengths.",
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

export default function ApolloAlternative() {
  return <AlternativeLayout data={data} />;
}
