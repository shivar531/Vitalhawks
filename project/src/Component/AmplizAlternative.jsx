import React from "react";
import AlternativeLayout from "./AlternativeLayout";

const data = {
  competitor: "Ampliz",
  path: "/ampliz-alternative",
  title: "Ampliz Alternative | Verified Direct Mobiles at $1.25 a Lead",
  description:
    "A done-for-you Ampliz alternative: direct mobile numbers of decision-makers, hand-verified, with work emails. Wrong mobiles replaced free; US mobiles DNC-checked. Test 10 free leads.",
  heroSub:
    "Are your reps filtering a platform when they could be calling? Ampliz offers a self-serve database with real APAC strength. If you'd rather receive a hand-verified list built to your brief, a done-for-you service may fit better.",
  fairPlay:
    "Ampliz is a capable B2B data provider with genuine strength in APAC, including specialised intelligence in areas like healthcare. For teams that want a self-serve database platform to search and filter on their own, it's a credible option with good regional coverage.",
  stayIf:
    "you want a self-serve database platform to filter yourself, you value its APAC and healthcare intelligence, and your team prefers to build and manage lists in-house.",
  table: [
    { label: "What you buy", them: "Self-serve database platform - search and filter", us: "A finished, verified contact list" },
    { label: "Who builds the list", them: "Your team, using platform filters", us: "Our research team, from your brief" },
    { label: "Pricing model", them: "Subscription / credit-based plans", us: "Per verified contact - no subscription, no seats" },
    { label: "Free tier", them: "Sample / trial on request", us: "Free sample list before you order" },
    { label: "Accuracy guarantee", them: "See Ampliz's current terms", us: "95% at delivery - wrong mobile numbers replaced free on paid plans" },
    { label: "Verification", them: "Database-scale verification", us: "Checked by a person before every delivery" },
    { label: "Turnaround", them: "Instant filtering, then your team refines it", us: "List in your inbox within 48 hours" },
    { label: "How you get it", them: "Access a platform you operate", us: "A ready list delivered to your inbox" },
  ],
  tableNote:
    "Ampliz details reflect the vendor's publicly reported product and positioning. Check their site for current terms, as plans change.",
  asOf: "July 2026",
  faqs: [
    {
      q: "Is VitalHawks a replacement for Ampliz?",
      a: "They solve it differently. Ampliz gives you a platform to search its data yourself. VitalHawks delivers a finished, hand-verified list to your brief. Teams that would rather receive the list than run the platform choose us.",
    },
    {
      q: "How is your data different from Ampliz's?",
      a: "Both give you contact data. The difference is model and verification: Ampliz is a self-serve database you filter; we research and hand-verify each list per brief, focused on direct mobile numbers, and deliver it ready to use with a replace-if-wrong guarantee.",
    },
    {
      q: "Do I need to learn a platform?",
      a: "No. There's no platform to operate and no filters to master. You send a brief and receive a verified list — that's the whole workflow.",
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

export default function AmplizAlternative() {
  return <AlternativeLayout data={data} />;
}
