import React from "react";
import AlternativeLayout from "./AlternativeLayout";

// Clay facts below come from clay.com/pricing and Clay's own product pages,
// checked 11 December 2026. Re-check clay.com/pricing before changing them.
const data = {
  competitor: "Clay",
  path: "/clay-alternative",
  title: "Clay Alternative | Verified Direct Mobiles at $1.25 a Lead",
  description:
    "Used Clay only to build a prospect list? VitalHawks builds it for you around hand-verified direct mobile numbers, with work emails. Wrong mobiles replaced free. $1.25 a lead.",
  heroSub:
    "Did you sign up for Clay to build tables, or to get one clean list? Clay is a powerful workspace for enriching and automating data. If all you wanted was a list with direct mobile numbers that connect, you may not need waterfalls and credits at all.",
  shortAnswer:
    "If you use Clay mainly to build and verify a prospect list, VitalHawks is a done-for-you alternative: you send the same criteria you would put in a Clay table (job titles, industry, company size, country), our team builds the list around each decision-maker's direct mobile number, checks every mobile and work email by hand, and you get a finished file with 95% accuracy at delivery. Wrong mobile numbers are replaced free on paid plans, and US mobiles are checked against the National Do Not Call Registry and UK mobiles against TPS and CTPS. It costs $1.25 per verified lead on the 3,000-lead plan, with no tables, actions or data credits to manage, and you can test 10 free verified leads from your own segment first. If you need custom enrichment, AI research or CRM automation, Clay is still the better tool.",
  fairPlay:
    "Clay is genuinely impressive. It pulls data from a large marketplace of providers into one table, runs waterfall enrichment so a missing email from one source can be found in another, lets you add AI research columns, and pushes results into your CRM and sequencing tools. For a RevOps or growth team that wants to design its own data workflows, it is one of the most flexible tools available, and it has a free plan to start.",
  stayIf:
    "you have someone who enjoys building tables and workflows, you need custom enrichment (tech stack, hiring signals, AI-written research per account) on top of contact data, or you want lists to refresh automatically inside your CRM.",
  table: [
    { label: "What you buy", them: "A data enrichment and workflow platform", us: "A finished, verified prospect list" },
    { label: "Who builds the list", them: "You, by setting up tables, sources and enrichment steps", us: "Our research team, from your brief" },
    { label: "How usage is measured", them: "Monthly actions plus data credits per enrichment", us: "Per verified lead on the list you asked for" },
    { label: "Direct mobile numbers", them: "Found through the phone providers you connect, using credits", us: "Every lead built around a direct mobile, checked by a person" },
    { label: "Verification", them: "Automated, through the providers you connect", us: "Every mobile and work email checked by a person before delivery" },
    { label: "Accuracy", them: "Depends on the providers and steps you choose", us: "95% at delivery - wrong mobile numbers replaced free on paid plans" },
    { label: "Setup and learning curve", them: "Tables, waterfalls and formulas to learn", us: "None: send your criteria, get a file" },
    { label: "What you own", them: "Data in your workspace while you use it", us: "The delivered file, yours to keep" },
    { label: "Best suited to", them: "Teams designing their own data and enrichment workflows", us: "Teams that just need one clean list for a market" },
  ],
  themPrice:
    "Free plan, then monthly plans priced in actions and data credits (from $50/month per clay.com/pricing, Dec 2026)",
  tableNote:
    "Clay details reflect Clay's own published pricing page and product pages as of 11 December 2026. Clay changes plans and credit rules from time to time, so check clay.com/pricing for current figures.",
  asOf: "December 2026",
  faqs: [
    {
      q: "Is VitalHawks a replacement for Clay?",
      a: "Only for one job: building and verifying a prospect list. Clay is a platform for designing your own enrichment workflows; we deliver the finished list. If you used Clay mostly to get direct mobiles and verified emails for one market, we can replace that part. If you rely on custom enrichment, AI research columns or CRM automation, keep Clay.",
    },
    {
      q: "Do I need to learn tables, waterfalls or credits?",
      a: "No. You tell us job titles, industry, company size and country, and we build the list. There are no actions, data credits or formulas to manage.",
    },
    {
      q: "How is the list verified?",
      a: "Every direct mobile number and work email is checked by a person on our team before delivery, and lists are 95% accurate at delivery. On paid plans, wrong mobile numbers are replaced free, and US mobiles are checked against the National Do Not Call Registry and UK mobiles against TPS and CTPS. Call a few of the free 10 leads yourself to judge.",
    },
    {
      q: "Can I use a VitalHawks list inside Clay or my CRM?",
      a: "Yes. You get a file you own, so you can import it into Clay, your CRM or your sequencing tool and enrich it further if you want.",
    },
  ],
};

export default function ClayAlternative() {
  return <AlternativeLayout data={data} />;
}
