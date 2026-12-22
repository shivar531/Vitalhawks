import React from "react";
import AlternativeLayout from "./AlternativeLayout";

const data = {
  competitor: "Kaspr",
  path: "/kaspr-alternative",
  title: "Kaspr Alternative | Verified Direct Mobiles at $1.25 a Lead",
  description:
    "A done-for-you Kaspr alternative: direct mobile numbers of decision-makers, hand-verified, with work emails. Wrong mobiles replaced free; US mobiles DNC-checked. Test 10 free leads.",
  heroSub:
    "How many hours a week does your team spend revealing contacts one LinkedIn profile at a time? Kaspr is handy for that. If you need a whole verified list of decision-makers without the manual work, a done-for-you service may fit better.",
  fairPlay:
    "Kaspr is a well-liked LinkedIn prospecting tool, offering a browser extension that reveals phone numbers and emails as you browse, plus a freemium plan to start for free. For individual reps and small teams doing hands-on, one-by-one prospecting on LinkedIn, it's a quick and convenient option.",
  stayIf:
    "you prospect one contact at a time on LinkedIn, you want a freemium browser extension for quick reveals, and manual per-profile sourcing suits how your team works.",
  table: [
    { label: "What you buy", them: "Browser extension - reveals contacts per profile", us: "A finished, verified contact list" },
    { label: "Who builds the list", them: "You, one LinkedIn profile at a time", us: "Our research team, from your brief" },
    { label: "Pricing model", them: "Freemium with credit-based reveals", us: "Per verified contact - no subscription, no seats" },
    { label: "Free tier", them: "Yes - free plan available to test", us: "Free sample list before you order" },
    { label: "Accuracy guarantee", them: "See Kaspr's current terms", us: "95% at delivery - wrong mobile numbers replaced free on paid plans" },
    { label: "Verification", them: "Reveal-time from aggregated sources", us: "Checked by a person before every delivery" },
    { label: "Turnaround", them: "Instant per profile, list built manually by you", us: "List in your inbox within 48 hours" },
    { label: "Best suited to", them: "Hands-on, one-by-one LinkedIn prospecting", us: "Whole lists, done for you, at volume" },
  ],
  tableNote:
    "Kaspr details reflect the vendor's publicly reported product and plans. Check their site for current figures, as plans change.",
  asOf: "July 2026",
  themPrice: "Starter $49 to $65 and Business $79 to $99 per user a month, depending on billing",
  pricing: {
    sourceUrl: "https://www.kaspr.io/pricing",
    checked: "12 December 2026",
    points: [
      "Kaspr has Free, Starter, Business, Enterprise and Organization plans, priced per user.",
      "In US dollars, Starter is shown at $49 or $65 and Business at $79 or $99 per user a month, depending on billing. Enterprise and Organization are custom.",
      "Phone credits are capped per user: 5 a month on Free, 100 on Starter and 200 on Business. Enterprise lists unlimited phone credits.",
    ],
    perContact:
      "So a Starter user can reveal up to 100 phone numbers a month. A list of 3,000 decision-makers with mobiles would take many user-months of credits, plus the time to find each person on LinkedIn.",
  },
  faqs: [
    {
      q: "Is VitalHawks a replacement for Kaspr?",
      a: "For building whole prospect lists, yes; for one-by-one LinkedIn reveals, no. Kaspr reveals contacts as you browse LinkedIn, one at a time. VitalHawks builds the entire verified list for you from a brief. Teams that need volume without the manual clicking use us instead.",
    },
    {
      q: "How is your data different from Kaspr's?",
      a: "Kaspr surfaces a contact per profile while you prospect. We research and hand-verify a full list of decision-makers with direct mobiles, then deliver it ready to use — no browsing or reveal-by-reveal work.",
    },
    {
      q: "Do I need to prospect on LinkedIn myself?",
      a: "No. That's the point of a done-for-you service — you send a brief, we build and verify the list. There's no extension to install and no per-profile work.",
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

export default function KasprAlternative() {
  return <AlternativeLayout data={data} />;
}
