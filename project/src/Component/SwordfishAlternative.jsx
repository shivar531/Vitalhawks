import React from "react";
import AlternativeLayout from "./AlternativeLayout";

// Route: /swordfish-alternative
// Query targets: "Swordfish AI alternative", "Swordfish alternative for
// cell phone numbers", "Swordfish AI vs done-for-you list".
// Swordfish pricing facts come from its own help centre (checked 19 Dec 2026).

const data = {
  competitor: "Swordfish",
  path: "/swordfish-alternative",
  title: "Swordfish Alternative | Verified Direct Mobiles at $0.40 a Lead",
  description:
    "A done-for-you Swordfish AI alternative: direct mobile numbers of decision-makers, human-verified, with work emails. No seat to run. $0.40 a lead. Test 10 free leads.",
  shortAnswer:
    "If you use Swordfish mainly to get cell phone numbers for a prospect list, VitalHawks is a done-for-you alternative: you send a brief (job titles, industry, company size, location), our team finds each decision-maker's direct mobile number and human-verifies it, and you get a finished list with work emails alongside. Swordfish sells a seat you run lookups from; we deliver the list. It costs $0.40 per verified lead (down to $0.36 on 10,000 leads), with no seats or credits, every list carries a 100% accuracy guarantee with every wrong number replaced free, and you can test 10 free verified leads from your own segment first.",
  heroSub:
    "How many of the cell numbers your reps pulled last month actually reached the person you wanted? Swordfish is built around finding mobile numbers fast. When you need a few thousand of them for one segment, the question shifts from how many lookups you can run to how many numbers connect.",
  fairPlay:
    "Swordfish is one of the few contact tools that puts cell phone numbers at the centre of its product rather than treating them as an add-on. Its current plans are unlimited within a fair use policy, so a rep can look up numbers without counting credits, and for a seller who prospects every day and likes to find contacts on the fly, that is a genuinely useful setup.",
  stayIf:
    "one or two reps prospect every day, they like finding numbers themselves as they go, and a flat monthly seat suits you better than paying per finished list.",
  table: [
    { label: "What you buy", them: "A software seat - mobile and email lookups", us: "A finished, verified contact list" },
    { label: "Who builds the list", them: "Your reps, lookup by lookup", us: "Our research team, from your brief" },
    { label: "Pricing model", them: "Per seat; current plans unlimited within a fair use policy", us: "Per verified contact - no seats, no credits" },
    { label: "Primary workflow", them: "Search and look up contacts in the app", us: "You send a brief; we send a file" },
    { label: "Accuracy guarantee", them: "See Swordfish's current terms", us: "100% accuracy guarantee - every wrong number replaced free" },
    { label: "Verification", them: "Automated, from its data sources", us: "Human-verified before every delivery" },
    { label: "Turnaround", them: "Instant per lookup", us: "Up to 2,000 fresh contacts a day (1,000 leads within a day)" },
    { label: "Best suited to", them: "Daily, rep-led prospecting", us: "Bulk lists for one segment, ready to call" },
  ],
  tableNote:
    "Swordfish details come from its own help centre article on how subscriptions and pricing work. Plans change, so check Swordfish's site for current terms before you decide.",
  asOf: "December 2026",
  themPrice: "Unlimited Solo $99 a month per user (fair use); Unlimited Teams billed yearly, price not published",
  pricing: {
    sourceUrl:
      "https://swordfishapp-help.freshdesk.com/support/solutions/articles/73000650849-how-subscriptions-and-pricing-work",
    checked: "19 December 2026",
    points: [
      "Swordfish's current plans (from July 2025) are Unlimited Solo and Unlimited Teams, and both include cell phone numbers.",
      "Unlimited Solo is listed at $99 a month. Unlimited Teams is billed yearly, and the help centre gives no price for it.",
      "Unlimited usage is subject to Swordfish's fair use policy; higher limits are approved case by case. Older plans were credit-based.",
    ],
    perContact:
      "Our working: a $99 seat gives one person unlimited lookups within fair use, so the real cost per usable number depends on how many lookups that person has time to run and how many of the numbers connect when dialled.",
  },
  faqs: [
    {
      q: "Why would I switch from Swordfish?",
      a: "Swordfish gives your reps a seat to look up numbers themselves. If what you actually want is a few thousand direct mobiles for one segment, ready to call, that is hours of rep time spent searching and checking. We do the research and checking for you and deliver the finished list.",
    },
    {
      q: "Is Swordfish really unlimited?",
      a: "Swordfish's help centre says its current Unlimited Solo and Unlimited Teams plans are unlimited within its fair use policy, with higher limits approved case by case. Check its current terms before you buy, as plans change.",
    },
    {
      q: "How does pricing compare?",
      a: "Swordfish charges per seat: Unlimited Solo is listed at $99 a month for one person (checked 19 December 2026). We charge $0.40 per verified lead (down to $0.36 on 10,000 leads), with no seat or subscription, so you pay only for the list you ask for.",
    },
    {
      q: "Do you provide cell phone numbers?",
      a: "Yes. Every lead is built around the decision-maker's direct mobile number, with their verified work email alongside, as standard.",
    },
    {
      q: "What if the data is wrong?",
      a: "Every list comes with a 100% accuracy guarantee: on paid plans, any direct mobile number that turns out to be wrong is replaced free within 48 hours. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
    },
  ],
};

export default function SwordfishAlternative() {
  return <AlternativeLayout data={data} />;
}
