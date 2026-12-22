import React from "react";
import AlternativeLayout from "./AlternativeLayout";

// Route: /dnb-hoovers-alternative
// Query targets: "D&B Hoovers alternative", "Dun and Bradstreet alternatives",
// "D&B Hoovers pricing", "Hoovers alternative with mobile numbers".
// D&B Hoovers Essentials prices come from dnb.com (checked 22 Dec 2026).

const data = {
  competitor: "D&B Hoovers",
  path: "/dnb-hoovers-alternative",
  title: "D&B Hoovers Alternative | Verified Direct Mobiles at $1.25 a Lead",
  description:
    "A done-for-you D&B Hoovers alternative: direct mobile numbers of decision-makers, checked by a person, with work emails. No credits to manage. $1.25 a lead. Test 10 free leads.",
  shortAnswer:
    "If you use D&B Hoovers mainly to build lists of people to call, VitalHawks is a done-for-you alternative: you send a brief (job titles, industry, company size, location), our team finds and checks each decision-maker's direct mobile number by hand, and you get a finished list with verified work emails alongside. Hoovers is a company and contact database you search with credits; we deliver the list. It costs $1.25 per verified lead on the 3,000-lead plan, with no subscription or credits, wrong mobile numbers are replaced free on paid plans, and you can test 10 free verified leads from your own segment first.",
  heroSub:
    "How many of the contacts you exported from Hoovers last quarter picked up when your reps called? D&B is built around company data: firmographics, corporate family trees and business records. When the job is reaching the decision-maker on their own phone, the question becomes how many numbers connect, not how many records you can export.",
  fairPlay:
    "D&B Hoovers sits on Dun & Bradstreet's business records, the same data behind the D-U-N-S Number, so its company information is deep: firmographics, corporate linkages and financial signals that are hard to find elsewhere. The Essentials plan is self-serve with a published monthly price and can be cancelled at any time, which makes it a sensible tool for researching accounts and sizing a market.",
  stayIf:
    "your team mainly researches companies - company size, ownership, corporate family trees, financial signals - and finds individual contacts as it goes, rather than needing a large list of decision-maker mobiles for one segment.",
  table: [
    { label: "What you buy", them: "A database subscription - company and contact credits", us: "A finished, verified contact list" },
    { label: "Main strength", them: "Company data and corporate linkages (D-U-N-S)", us: "Direct mobile numbers of decision-makers" },
    { label: "Who builds the list", them: "Your team, search by search", us: "Our research team, from your brief" },
    { label: "Pricing model", them: "Monthly or annual plan with a set number of credits", us: "Per verified contact - no subscription, no credits" },
    { label: "Direct mobile numbers", them: "Not stated on the Essentials plan page (it lists direct dials)", us: "Built around the direct mobile, as standard" },
    { label: "Verification", them: "From D&B's data sources", us: "Checked by a person before every delivery" },
    { label: "Accuracy guarantee", them: "See D&B's current terms", us: "95% at delivery - wrong mobile numbers replaced free on paid plans" },
    { label: "Turnaround", them: "Instant per search and export", us: "List in your inbox within 48 hours" },
  ],
  tableNote:
    "D&B Hoovers details come from its own D&B Hoovers Essentials product page on dnb.com. Plans change, so check D&B's site for current terms before you decide.",
  asOf: "December 2026",
  themPrice: "Essentials $49 a month (150 company + 150 contact credits) or $529 a year (1,800 + 1,800)",
  pricing: {
    sourceUrl: "https://www.dnb.com/en-us/products/dnb-hoovers-smb.html",
    checked: "22 December 2026",
    points: [
      "D&B Hoovers Essentials monthly plan: $49 a month for 150 company credits and 150 contact credits.",
      "Essentials annual plan: $529 a year for 1,800 company credits and 1,800 contact credits. More credits can be added at any time.",
      "The page says you can cancel at any time and that the plan renews at the list price in effect at renewal. It lists direct dials and emails, and does not say whether mobile numbers are included.",
    ],
    perContact:
      "Our working: $49 for 150 contact credits is about $0.33 per contact credit before any checking. The real cost per usable contact depends on how many of the exported numbers reach the person you want, and on the time your team spends searching and cleaning the list.",
  },
  faqs: [
    {
      q: "Why would I switch from D&B Hoovers?",
      a: "Hoovers is strongest on company data. If what you actually need is a few thousand decision-makers' direct mobile numbers for one segment, ready to call, that means hours of searching, exporting and checking. We do the research and checking for you and deliver the finished list.",
    },
    {
      q: "How much does D&B Hoovers cost?",
      a: "D&B's own product page lists D&B Hoovers Essentials at $49 a month for 150 company and 150 contact credits, or $529 a year for 1,800 of each (checked 22 December 2026). We charge $1.25 per verified lead on the 3,000-lead plan, with no subscription or credits.",
    },
    {
      q: "Does D&B Hoovers include mobile numbers?",
      a: "D&B's Essentials page says you can build lists of emails and phone numbers and lists direct dials in its data, but it does not say whether personal mobile numbers are included. Every VitalHawks lead is built around the decision-maker's direct mobile number, with a verified work email alongside.",
    },
    {
      q: "Can I use VitalHawks alongside D&B Hoovers?",
      a: "Yes. Some teams keep a company-data tool for account research and use us when they need a ready-to-call list of decision-makers in a segment. Send us the accounts or criteria and we build the contacts.",
    },
    {
      q: "What if the data is wrong?",
      a: "We guarantee 95% accuracy at delivery. On paid plans, any direct mobile number that turns out to be wrong is replaced free. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
    },
  ],
};

export default function DnbHooversAlternative() {
  return <AlternativeLayout data={data} />;
}
