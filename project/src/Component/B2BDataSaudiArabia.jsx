import React from "react";
import GuidePage from "./GuidePage";

// Route: /b2b-data-saudi-arabia
// Query targets: "Saudi Arabia B2B email list", "KSA decision makers contact list",
// "Saudi B2B mobile number list", "Riyadh B2B lead list".
// Saudi page approved by Shiva on 12 Dec 2026. Uses only confirmed offer facts.
// Copy follows Shiva's NEPQ / Chris Voss style: problem-first questions,
// labels, no-oriented questions, no hype.

const faqs = [
  {
    q: "Can you build a B2B lead list for Saudi Arabia?",
    a: "Yes. Tell us the industry, company size, city and job titles you want to reach in Saudi Arabia, and we build the list from scratch around each decision-maker's direct mobile number, with their work email alongside, verified by our team before delivery.",
  },
  {
    q: "Do your Saudi lists include direct mobile numbers?",
    a: "Yes. VitalHawks is a mobile-number focused company. Every lead is built around the decision-maker's direct mobile number, because in Saudi Arabia a lot of business still moves by phone and WhatsApp rather than by email.",
  },
  {
    q: "How much does a Saudi Arabia B2B lead list cost?",
    a: "$0.40 per verified lead (down to $0.36 on 10,000 leads), in USD. There are no seats, no credits and no annual contract, and you can test 10 free verified leads first.",
  },
  {
    q: "Can I target Riyadh, Jeddah or the Eastern Province only?",
    a: "Yes. The list is built to your brief, so you can ask for one city, one region or the whole Kingdom, filtered by industry, company size and job titles.",
  },
  {
    q: "How accurate is the data?",
    a: "Every direct mobile number and work email is verified by our team before it reaches you, and every list comes with a 100% accuracy guarantee: on paid plans, every wrong mobile number is replaced free within 48 hours.",
  },
  {
    q: "Is a ready-made Saudi email list cheaper?",
    a: "Usually, per file. A bulk list is built once and sold to many buyers, so you get the same contacts as everyone else, often without checked mobile numbers. A custom list costs more per row but is built only to your target and checked before delivery. Test both on the same segment and compare what connects.",
  },
  {
    q: "Can I test the data before I pay?",
    a: "Yes. We build 10 verified leads to your exact Saudi brief for free. Call the mobiles, run the emails through your own verifier and decide for yourself.",
  },
];

export default function B2BDataSaudiArabia() {
  return (
    <GuidePage
      path="/b2b-data-saudi-arabia"
      eyebrow="Saudi Arabia B2B data"
      h1="Custom B2B lead lists for Saudi Arabia,"
      h1Accent="built around direct mobile numbers"
      shortAnswer="VitalHawks builds B2B prospect lists for teams selling into Saudi Arabia. You tell us the industry, company size, city and job titles; we build the list from scratch around each decision-maker's direct mobile number, with a work email alongside, and verify every contact, backed by a 100% accuracy guarantee: every wrong number is replaced free. It costs $0.40 per verified lead (down to $0.36 on 10,000 leads), and you can test 10 free verified leads first."
      offerLine="$0.40 per verified lead · down to $0.36 on 10,000 · 10 free leads to test first"
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "You bought a Saudi contact list. Half the numbers were switchboards, a good share of the emails bounced, and the people who did answer had left the company a year ago. Was it the market, or was it the list?",
            "It seems like most Saudi data on sale is built for volume, not for reaching the person who signs. What would it change for your pipeline if every number on the list was the decision-maker's own mobile, verified by our team before you got it?",
          ],
        },
        {
          h2: "Why Saudi decision-makers are hard to reach",
          list: [
            { title: "Business moves by phone and WhatsApp.", text: "A work email alone often goes unread. The direct mobile is what gets a reply." },
            { title: "Company websites rarely list people.", text: "Many Saudi firms publish a general inbox and a switchboard, not the names of their heads of department." },
            { title: "Bulk lists go stale fast.", text: "A file built once and resold many times keeps people who moved on long ago." },
            { title: "Titles vary.", text: "The same job can be called a general manager, a director or a head of department, so a keyword search misses people a researcher would find." },
          ],
        },
        {
          h2: "Database, bulk Saudi list or a custom list?",
          table: {
            head: ["", "Custom list (VitalHawks)", "B2B database", "Ready-made bulk Saudi list"],
            rows: [
              ["How you get it", "Built to your brief", "Search and export yourself", "One file sold to many buyers"],
              ["Direct mobile numbers", "On every lead, verified by our team", "Extra credits per number", "Rarely checked"],
              ["Who checks the data", "A person, before delivery", "Automated checks", "Usually nobody"],
              ["How you pay", "$0.40 per lead, down to $0.36 on 10,000", "Seats or credits, often yearly", "Per file"],
              ["Test first", "10 free leads to your brief", "Trial, if offered", "Rarely"],
            ],
          },
        },
        {
          h2: "How it works",
          steps: [
            { title: "Tell us who you sell to in Saudi Arabia.", text: "Industry, company size, city or region, and the job titles you want to reach." },
            { title: "Test 10 free leads.", text: "We build 10 verified leads to that brief. Call the mobiles and check the emails yourself." },
            { title: "Get the full list.", text: "If the sample holds up, we build the rest at $0.40 per verified lead (down to $0.36 on 10,000 leads). The file is yours." },
          ],
        },
        {
          h2: "Questions to ask before you buy any Saudi list",
          list: [
            "Is each number the person's own mobile, or a company switchboard?",
            "When was each contact last checked, and by whom?",
            "Will you build a sample to my own target, not a ready-made demo file?",
            "What happens if a mobile number turns out to be wrong?",
            "Do I own the file, with no seat or renewal attached?",
          ],
        },
        {
          h2: "Selling across the Gulf?",
          links: [
            { name: "UAE B2B lead lists (Dubai and Abu Dhabi)", path: "/b2b-data-uae" },
            { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
            { name: "Pricing", path: "/Pricing" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to test it on your own Saudi market first?"
      ctaText="Tell us who you sell to in Saudi Arabia. We build 10 verified leads to that brief for free, each with a direct mobile number and a work email, so you can judge the data before you pay anything."
      related={[
        { name: "UAE B2B lead lists", path: "/b2b-data-uae" },
        { name: "UK B2B lead lists", path: "/b2b-data-uk" },
        { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
        { name: "Buy a custom B2B lead list", path: "/buy-b2b-lead-list" },
      ]}
    />
  );
}
