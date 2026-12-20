import React from "react";
import GuidePage from "./GuidePage";

// Route: /how-to-get-phone-numbers-for-cold-calling
// Query targets: "how to get phone numbers for cold calling",
// "list of cell phone numbers for cold calling", "best phone number finder for cold calling",
// "where to get mobile numbers for B2B cold calling".
// The routes a buyer really has, with honest trade-offs. No competitor prices or
// connect-rate figures (none sourced), no claims about other vendors' data quality.

const faqs = [
  {
    q: "How do I get phone numbers for B2B cold calling?",
    a: "There are four main routes: look numbers up one by one with a phone finder tool, export a list from a B2B database and enrich it, buy a ready-made list, or have a custom list built for you with each number checked by a person. For calling named decision-makers, what matters most is that the number is the person's direct mobile and that it still belongs to them.",
  },
  {
    q: "Where can I get a list of cell phone numbers for cold calling?",
    a: "From B2B data tools that show mobile numbers when you spend credits, from list sellers, or from a provider that builds a custom list to your target roles, industry and country. Whichever you use, ask for a sample built to your own target and call a few numbers before you pay for the full list.",
  },
  {
    q: "What is the best phone number finder for cold calling?",
    a: "The best one is the one whose numbers reach your buyers. Coverage differs by country, industry and seniority, so test two or three options on the same 20 people you actually want to call and count how many numbers ring the right person. Compare the cost per number that works, not the cost per credit.",
  },
  {
    q: "Should I call mobile numbers or direct dials?",
    a: "If you want to speak to one named decision-maker, their direct mobile is usually the most direct route because it is the phone they carry. A direct dial rings a desk line and a switchboard reaches reception. Check which type of number a list contains before you buy it.",
  },
  {
    q: "Is it legal to cold call business mobile numbers?",
    a: "It depends on the country and how you call. In the US, the TCPA and Do Not Call rules apply to mobiles, and in the UK you must screen numbers against TPS and CTPS. Read the rules for the market you call before you start, and keep an opt-out list. This is general information, not legal advice.",
  },
  {
    q: "How can I check a phone list before buying it?",
    a: "Ask for a sample built to your real target, look for a phone-type field (mobile, direct, HQ), call five numbers and note who answers, spot-check that the people are still in the role on LinkedIn, and divide the price by the numbers that pass, not by the rows in the file.",
  },
  {
    q: "How does VitalHawks get phone numbers?",
    a: "VitalHawks is a mobile-number focused company. We build each list to your brief around the decision-maker's direct mobile number, with a verified work email alongside, and a person checks every lead before delivery. Accuracy is 95% at delivery and the price is $1.25 per lead on the 3,000-lead plan.",
  },
  {
    q: "Can I test the numbers before I buy?",
    a: "Yes. Tell us the roles, industry and country you call. We build 10 verified leads to that brief for free, each with a direct mobile and a work email. Call them yourself, then decide.",
  },
];

export default function PhoneNumbersForColdCalling() {
  return (
    <GuidePage
      path="/how-to-get-phone-numbers-for-cold-calling"
      eyebrow="Phone data for cold calling"
      h1="How to get phone numbers for cold calling:"
      h1Accent="four routes, and how to check the numbers"
      shortAnswer="You can look numbers up one at a time with a phone finder tool, export and enrich a list from a B2B database, buy a ready-made list, or have a custom list built with every number checked by a person. For B2B cold calling, the route matters less than two checks: is it the decision-maker's direct mobile, and is it still theirs? Test any source on 10 to 20 people you actually want to call before you pay for more."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "Your reps have a calling block booked for Monday. The list has a phone number on every row. By 11am they have heard a lot of hold music, left a pile of voicemails and spoken to two people who left the company last year. Was the pitch wrong, or were the numbers?",
            "Most of the time it is the numbers. A full phone column tells you nothing about who answers.",
          ],
        },
        {
          h2: "The four ways to get phone numbers for cold calling",
          table: {
            head: ["", "Phone finder tool", "Database export + enrichment", "Ready-made list", "Custom hand-checked list"],
            rows: [
              ["How it works", "Look up one person at a time, often in a browser extension", "Filter a database, export, then fill missing phones with one or more tools", "Buy a file someone has already compiled", "A provider builds the list to your brief and checks each number"],
              ["How you pay", "Usually credits per number found, on a monthly plan", "Seat or credits, plus the enrichment tools", "One-off price for the file", "Per lead delivered"],
              ["Your team's time", "High: every lookup is manual", "Medium: building, deduping and checking", "Low to buy, high to clean", "Low: you send a brief"],
              ["Number type", "Mixed: mobile, direct or HQ, depending on the tool", "Mixed, often unlabelled", "Often unknown", "Should be stated per lead; ask"],
              ["Best for", "A few named accounts", "Teams with an ops person and a tool budget", "Rarely a good fit for named-buyer calling", "Teams that want to start calling without the research"],
            ],
          },
          paras: [
            "None of these is right for everyone. A rep working ten target accounts a week can do fine with a finder tool. A team that needs 3,000 decision-makers in one segment usually spends more on reps' research hours than on the data itself.",
          ],
        },
        {
          h2: "Route 1: phone finder tools",
          paras: [
            "Finder tools show a contact's phone number when you spend a credit, usually from a browser extension on LinkedIn or the company's website. They are quick to start and good for a handful of named accounts.",
            "The catch is scale and checking. Phone credits are usually limited and cost more than email credits, a number found is not always a mobile, and nobody has checked that it still reaches the person. Coverage also varies a lot by country, so a tool that works well for US tech buyers may return little for UK manufacturing or UAE construction.",
          ],
        },
        {
          h2: "Route 2: export from a database and enrich",
          paras: [
            "Many teams filter a B2B database or a Sales Navigator search, export the people, then run the file through one or more enrichment tools to fill in phones. Running several tools in sequence (waterfall enrichment) finds more numbers than one tool alone.",
            "It fills in more rows, but more rows is not the same as more right numbers. Someone still has to dedupe, label which numbers are mobiles, and check that the people are still in role.",
          ],
          links: [
            { name: "Waterfall enrichment vs hand-verified data", path: "/waterfall-enrichment-vs-hand-verified" },
            { name: "Sales Navigator leads with direct mobiles", path: "/sales-navigator-email-list" },
          ],
        },
        {
          h2: "Route 3: buy a ready-made list",
          paras: [
            "Bulk lists sold by count are the cheapest per row and the hardest to judge. Ask where the numbers came from, when they were last checked, which are mobiles and what happens when one is wrong. If the seller cannot answer, the list was probably compiled once and resold many times.",
          ],
        },
        {
          h2: "Route 4: a custom list with every number checked",
          paras: [
            "A done-for-you provider takes your brief (roles, industry, company size, country), builds the list from scratch and checks each number before you get it. You pay per lead and your reps start calling instead of researching.",
            "This is what VitalHawks does. We are a mobile-number focused company: each lead is built around the decision-maker's direct mobile number, with a verified work email alongside, for teams selling into the US, UK and UAE. A person checks every lead, accuracy is 95% at delivery, and the price is $1.25 per lead on the 3,000-lead plan.",
          ],
          links: [
            { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
            { name: "Done-for-you lead lists", path: "/done-for-you-lead-lists" },
            { name: "Pricing", path: "/Pricing" },
          ],
        },
        {
          h2: "How to check any phone list before you call it",
          steps: [
            { title: "Test on your own target.", text: "Pick 10 to 20 people you actually want to reach and run every source you are considering on the same names." },
            { title: "Look for a phone-type field.", text: "Mobile, direct dial or HQ. If every number is just 'phone', ask what it is." },
            { title: "Call five numbers yourself.", text: "Note who answers: the person, a desk voicemail, or a receptionist." },
            { title: "Check the people are still in role.", text: "Spot-check names on LinkedIn: right person, right title, same company." },
            { title: "Ask what happens when a number is wrong.", text: "A clear replacement promise shows the provider stands behind its data." },
            { title: "Work out the cost per working number.", text: "Total cost, including your team's time, divided by the numbers that reached the right person." },
          ],
        },
        {
          h2: "Check the calling rules for each market",
          paras: [
            "Getting the number is half the job; calling it the right way is the other half. In the US, B2B calls to mobiles fall under the TCPA and Do Not Call rules. In the UK, numbers must be screened against TPS and CTPS before you call. Read the rules for each country you call and keep an opt-out list. This page is general information, not legal advice.",
          ],
          links: [
            { name: "US cold-calling rules for mobiles", path: "/b2b-cold-calling-mobile-rules" },
            { name: "UK B2B lead lists (TPS and CTPS)", path: "/b2b-data-uk" },
            { name: "UAE B2B lead lists", path: "/b2b-data-uae" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to call 10 direct mobiles before you decide?"
      related={[
        { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
        { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
        { name: "How to build a prospect list", path: "/how-to-build-a-prospect-list" },
        { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
      ]}
    />
  );
}
