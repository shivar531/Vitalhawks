import React from "react";
import AlternativeLayout from "./AlternativeLayout";

const data = {
  competitor: "Ampliz",
  path: "/ampliz-alternative",
  title: "Ampliz Alternative | Verified Direct Mobiles at $0.40 a Lead",
  description:
    "A done-for-you Ampliz alternative: direct mobile numbers of decision-makers, human-verified, with work emails. Wrong mobiles replaced free; US mobiles DNC-checked. Test 10 free leads.",
  heroSub:
    "Are your reps filtering a platform when they could be calling? Ampliz offers a self-serve database with real APAC strength. If you'd rather receive a human-verified list built to your brief, a done-for-you service may fit better.",
  fairPlay:
    "Ampliz is a capable B2B data provider with genuine strength in APAC, including specialised intelligence in areas like healthcare. For teams that want a self-serve database platform to search and filter on their own, it's a credible option with good regional coverage.",
  stayIf:
    "you want a self-serve database platform to filter yourself, you value its APAC and healthcare intelligence, and your team prefers to build and manage lists in-house.",
  table: [
    { label: "What you buy", them: "Self-serve database platform - search and filter", us: "A finished, verified contact list" },
    { label: "Who builds the list", them: "Your team, using platform filters", us: "Our research team, from your brief" },
    { label: "Pricing model", them: "Subscription / credit-based plans", us: "Per verified contact - no subscription, no seats" },
    { label: "Free tier", them: "Sample / trial on request", us: "Free sample list before you order" },
    { label: "Accuracy guarantee", them: "See Ampliz's current terms", us: "100% accuracy guarantee - every wrong number replaced free" },
    { label: "Verification", them: "Database-scale verification", us: "Human-verified before every delivery" },
    { label: "Turnaround", them: "Instant filtering, then your team refines it", us: "Up to 2,000 fresh contacts delivered a day" },
    { label: "How you get it", them: "Access a platform you operate", us: "A ready list delivered to your inbox" },
  ],
  tableNote:
    "Ampliz details reflect the vendor's publicly reported product and positioning. Check their site for current terms, as plans change.",
  asOf: "July 2026",
  faqs: [
    {
      q: "Is VitalHawks a replacement for Ampliz?",
      a: "They solve it differently. Ampliz gives you a platform to search its data yourself. VitalHawks delivers a finished, human-verified list to your brief. Teams that would rather receive the list than run the platform choose us.",
    },
    {
      q: "How is your data different from Ampliz's?",
      a: "Both give you contact data. The difference is model and verification: Ampliz is a self-serve database you filter; we research and human-verify each list per brief, focused on direct mobile numbers, and deliver it ready to use with a replace-if-wrong guarantee.",
    },
    {
      q: "Do I need to learn a platform?",
      a: "No. There's no platform to operate and no filters to master. You send a brief and receive a verified list — that's the whole workflow.",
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

export default function AmplizAlternative() {
  return <AlternativeLayout data={data} />;
}
