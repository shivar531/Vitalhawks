import React from "react";
import AlternativeLayout from "./AlternativeLayout";

const data = {
  competitor: "Lusha",
  path: "/lusha-alternative",
  title: "Lusha Alternative | Verified Direct Mobiles at $1.25 a Lead",
  description:
    "A done-for-you Lusha alternative: direct mobile numbers of decision-makers, hand-verified, with work emails. Wrong mobiles replaced free; US mobiles DNC-checked. Test 10 free leads.",
  heroSub:
    "What happens to your credit balance when you need a few thousand mobile numbers instead of a handful? With Lusha your team runs the search, spends 5 credits on each phone number and checks the results. With VitalHawks you send a brief and get a finished list, checked by hand.",
  fairPlay:
    "Lusha gives you two ways to find contacts: a Chrome extension for the profile you are looking at, and a Prospecting search with filters or plain-language queries. You can save contacts to tables, reveal them in bulk and export to CSV or your CRM. Results are instant, and there is a free plan to try it on.",
  stayIf:
    "your reps like to search for and reveal contacts themselves, you need results the same minute, or you want contacts pushed straight into your CRM as you go.",
  table: [
    { label: "What you buy", them: "Software subscription - contact search and Chrome extension", us: "A finished, verified contact list" },
    { label: "Who builds the list", them: "Your team, using search filters, the extension and credits", us: "Our research team, from your brief" },
    { label: "Pricing model", them: "Subscription with credits; phone reveals consume more credits than emails", us: "Per verified contact - no credits, no seats" },
    { label: "Primary workflow", them: "Search platform and Chrome extension", us: "You send a brief; we send a file" },
    { label: "Accuracy guarantee", them: "See Lusha's current terms", us: "95% at delivery - wrong mobile numbers replaced free on paid plans" },
    { label: "Verification", them: "Platform-verified at database scale", us: "Checked by a person before every delivery" },
    { label: "Turnaround", them: "Instant per lookup", us: "List in your inbox within 48 hours" },
    { label: "Best suited to", them: "Teams that want to search and reveal contacts themselves", us: "Bulk lists including contacts with no profile" },
  ],
  tableNote:
    "Lusha details reflect the vendor's publicly published plans and widely reported product behaviour, including its documented credit model where phone reveals cost more credits than emails. Verify current plans on Lusha's website.",
  asOf: "December 2026",
  themPrice: "From $37.45 per user a month billed yearly; a phone reveal costs 5 credits",
  pricing: {
    sourceUrl: "https://www.lusha.com/pricing/",
    checked: "21 December 2026",
    points: [
      "Lusha has Free, Starter, Pro, Premium and Scale plans, priced per user.",
      "Billed yearly, Starter is $37.45 a month with 400 credits, Pro is $52.45 a month with 600 credits, and Premium is $299.95 a month with 3,400 credits. Billed monthly they are $49.90, $69.90 and $399.90. Scale is custom.",
      "An email reveal costs 1 credit and a phone number reveal costs 5 credits.",
    ],
    perContact:
      "Our working: on Pro billed yearly, 600 credits cover up to 120 phone reveals a month, about $0.44 per phone reveal if every credit goes on phones. That is before anyone checks whether the number reaches the right person.",
  },
  faqs: [
    {
      q: "Why would I switch from Lusha for bulk lists?",
      a: "Lusha can do bulk work: you can search, reveal contacts in bulk and export them. The difference is who does the job. With Lusha your team builds the search, spends 5 credits per phone number and checks the results. With VitalHawks you send a brief, and our team researches each contact and checks every mobile and work email by hand. If you already have Lusha, test both on the same 10 contacts and compare.",
    },
    {
      q: "How does pricing compare?",
      a: "Different model entirely. Lusha sells credits on a subscription, with phone reveals typically costing more credits than emails. We charge per verified contact delivered — no subscription, no seats, no credits expiring unused.",
    },
    {
      q: "Do you provide mobile numbers?",
      a: "Yes — direct mobile numbers plus verified work emails on every contact, as standard. Not a separate cost or a premium tier.",
    },
    {
      q: "How accurate is the data?",
      a: "We guarantee 95% accuracy at delivery. Every contact, with its direct mobile number and work email, is researched and checked by a person on our team before the list is sent, not matched automatically by a tool. You can judge the accuracy yourself first: ask for 10 free verified leads from your own segment.",
    },
    {
      q: "Can you handle large volumes?",
      a: "Yes. We've delivered 500–600 hand-verified contacts every working day for three consecutive weeks for a leading marketplace.",
    },
  ],
};

export default function LushaAlternative() {
  return <AlternativeLayout data={data} />;
}
