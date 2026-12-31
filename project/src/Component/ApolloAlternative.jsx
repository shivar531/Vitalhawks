import React from "react";
import AlternativeLayout from "./AlternativeLayout";

const data = {
  competitor: "Apollo.io",
  path: "/apollo-alternative",
  title: "Apollo.io Alternative | Verified Direct Mobiles at $0.40 a Lead",
  description:
    "Apollo works well for email, but a mobile number with email uses 9 credits. VitalHawks delivers both, verified by our team, at $0.40 a lead. Test 10 free.",
  heroSub:
    "Is email your team's main engine, or is it the phone? Apollo is a strong choice for email campaigns. Mobile numbers are a different story. A keyword search can bring back companies that only mention your word, and every contact with a mobile number and email uses 9 credits, while an email alone uses 1. Your team pays for the list first, and then cleans it.",
  fairPlay:
    "Apollo.io is one of the most popular sales platforms in the world, and deservedly so. It combines a very large contact database with sequencing and a dialer in a single subscription, publishes transparent self-serve pricing, and offers a free tier so teams can test before committing. For a team that wants database plus outreach on one bill, it's a sensible default.",
  stayIf:
    "your outbound is mostly email-led, your targets are largely US or Western Europe, and you want data, sequencing and dialling bundled into one subscription your team runs themselves.",
  table: [
    { label: "What you buy", them: "Software subscription - database, sequencing and dialer", us: "A finished, verified contact list" },
    { label: "Who builds the list", them: "Your team, using filters and credits", us: "Our research team, from your brief" },
    { label: "Pricing model", them: "Per-user subscription. 1 credit for an email, 9 for an email and phone number", us: "Per verified contact - no subscription, no seats" },
    { label: "Free tier", them: "Yes - free plan available to test", us: "Free sample list before you order" },
    { label: "Accuracy guarantee", them: "See Apollo.io's current terms", us: "100% accuracy guarantee - every wrong number replaced free" },
    { label: "Phone numbers per month", them: "Contacts with phone and email, for each seat on monthly billing: about 8 on Free, 277 on Basic and 444 on Professional", us: "No monthly limit from credits. Order 1,000, 5,000 or 10,000 contacts" },
    { label: "Verification", them: "Platform-verified at database scale", us: "Verified by our team before every delivery" },
    { label: "Turnaround", them: "Instant export, then your team cleans it", us: "Up to 2,000 fresh contacts delivered a day" },
    { label: "Best suited to", them: "Email-led outbound at global scale, run in-house", us: "Verified lists with direct mobiles, done for you" },
  ],
  tableNote:
    "Apollo.io details reflect the vendor's publicly published plans and widely reported product behaviour. Apollo.io publishes transparent self-serve pricing - check their site for current figures, as plans change.",
  asOf: "July 2026",
  themPrice: "Basic plan: $65 per seat if you pay monthly, or $49 a month if you pay for the year. Our team has also seen $56, $59 and $62 a month in different accounts. A phone number with email uses 9 credits",
  pricing: {
    sourceUrl: "https://www.apollo.io/pricing",
    checked: "31 December 2026",
    points: [
      "Email: 1 credit. Phone number: 8 credits. So a contact with both uses 9 credits.",
      "If you pay monthly: Basic is $65 per seat with 2,500 credits, and Professional is $99 per seat with 4,000 credits.",
      "If you pay for the year: Basic is $49 per seat a month with 30,000 credits for the year, and Professional is $79 with 48,000.",
      "The price can change from one account to another. In different Apollo accounts, our team has seen the monthly Basic plan at $56, $59 and $62.",
      "Monthly credits also limit your phone numbers. The Free plan gives 75 credits a month, which is about 9 phone numbers, or 8 with the email. Basic stops at about 312 phone numbers a month for each seat, or 277 if you want the email too. Professional stops at 500, or 444 with the email. After that, your team buys more credits or waits for the next month.",
      "The same credits also pay for enriching your data and other features.",
      "Unused credits do not roll over. They expire at the end of each billing cycle.",
    ],
    perContact:
      "So a team that calls and emails uses 9 credits for each contact, while a team that only emails uses 1. Add the hours your team spends searching, filtering and cleaning, and you have the real cost of each number.",
  },
  faqs: [
    {
      q: "Why does a keyword search in Apollo bring back the wrong companies?",
      a: "Apollo looks for your keyword in company descriptions and other text. Search for “logistics” and you can also get software firms, consultants and agencies that only sell to logistics companies. More filters help, but someone on your team still has to check the list. Our team checks the company type, job title, size and location before you receive a contact, so you do not pay for the wrong ones.",
    },
    {
      q: "How accurate is Apollo's data compared with yours?",
      a: "Accuracy varies by market and by record, and any database goes stale as people change jobs. The fair test is to pull the same segment from Apollo and ask us for 10 free verified leads, then run both through the same email verifier and call the mobile numbers yourself.",
    },
    {
      q: "Is VitalHawks a replacement for Apollo?",
      a: "Not exactly — Apollo is software you operate; VitalHawks is a service that delivers finished lists. Many teams keep a tool like Apollo for sequencing and use us for verified lists with direct mobiles. Others replace it entirely if data was the only reason they subscribed.",
    },
    {
      q: "How is your data different from Apollo's?",
      a: "Apollo's database is compiled at global scale and served through self-serve filters. Our lists are researched on our own platform and verified by our team for each brief, with a focus on the right decision-makers and direct mobile numbers. Different model, different strengths.",
    },
    {
      q: "Do I need a subscription?",
      a: "No. There's no subscription, no seats, and no credits. You pay per verified contact on the list you asked for: $0.40 a lead, down to $0.36 on 10,000 leads.",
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

export default function ApolloAlternative() {
  return <AlternativeLayout data={data} />;
}
