import React from "react";
import GuidePage from "./GuidePage";

// Route: /is-buying-a-lead-list-worth-it
// Query targets: "is it worth buying a lead list", "is buying an email list
// worth it B2B", "should I buy a B2B lead list", "buy vs build lead list".
// Won by Cognism, ZoomInfo, CrazyEgg, Leadfeeder, Tomba, UpLead and others,
// all framed as emails only. This page gives an honest yes/no answer and
// leads with direct mobile numbers. No figures for other providers and no
// unsourced statistics. Compliance lines mirror ColdCallingMobileRules.jsx
// and B2BDataUK.jsx (general information, not legal advice).

const faqs = [
  {
    q: "Is it worth buying a B2B lead list?",
    a: "It can be, if the list is built to your exact target buyers, each phone number and email has been checked against the named person, and you test a sample before paying for the full list. It is usually not worth it if the list is a generic file sold to many buyers, has no check dates, or gives only company switchboards and unverified emails.",
  },
  {
    q: "Is buying an email list a bad idea?",
    a: "Buying a list to send bulk email to people who never asked to hear from you is a bad idea: it hurts your sender reputation and can break email rules. Buying a small, targeted list of business decision-makers that you contact one to one, by call and personal email, is a common B2B practice. What matters is who is on the list, how it was checked and how you use it.",
  },
  {
    q: "Should I buy a lead list or build my own?",
    a: "Building your own gives you full control but costs your team's hours on research and checking. Buying a pre-built file is fast but often generic. A custom-built list sits in between: someone else does the research to your brief and checks each contact. Compare the options on cost per decision-maker you actually reach, including your team's time.",
  },
  {
    q: "What makes a bought lead list fail?",
    a: "The usual reasons are people who have left the company, phone fields that hold the main switchboard instead of the person's number, emails that were guessed and never checked, and contacts outside your real buyer profile. A list can look full and still reach very few of the people named on it.",
  },
  {
    q: "Why do direct mobile numbers change whether a list is worth it?",
    a: "A direct mobile number reaches the named decision-maker without going through reception, so each good row can turn into a real conversation instead of a voicemail or a gatekeeper. That is why VitalHawks builds every list around decision-makers' direct mobile numbers, with a verified work email alongside.",
  },
  {
    q: "Is it legal to buy a B2B lead list in the US and UK?",
    a: "Buying business contact data is generally legal, but how you use it is regulated. In the US, screen mobiles against the National Do Not Call Registry, and do not use an autodialer or a prerecorded or AI voice on mobiles without prior consent. In the UK, PECR and UK GDPR apply: screen numbers against TPS and CTPS and keep a record of why you are contacting each person. This is general information, not legal advice.",
  },
  {
    q: "How much does a custom B2B lead list cost at VitalHawks?",
    a: "VitalHawks charges ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, down to ₹24 a lead on bigger packs. Each lead has the decision-maker's name, title and company, a human-verified direct mobile number and a verified work email. There are no seats or credits.",
  },
  {
    q: "How can I tell if a lead list is worth it before I pay?",
    a: "Ask for a free sample built to your own target: the same job titles, industry, company size and country you sell to. Call the mobiles, send a few emails, check the people are still in role, and work out how many reached the named person. VitalHawks builds 10 free verified leads to your brief so you can do exactly that.",
  },
];

export default function IsBuyingLeadListWorthIt() {
  return (
    <GuidePage
      path="/is-buying-a-lead-list-worth-it"
      eyebrow="An honest answer for B2B sales teams"
      h1="Is buying a B2B lead list worth it?"
      h1Accent="When it pays off, and when it does not"
      shortAnswer="Buying a B2B lead list is worth it when the list is built to your exact buyers, each direct mobile number and work email has been checked against the named person, and you test a sample before you pay for the rest. It is rarely worth it when it is a generic file sold to many buyers, with no check dates and mostly switchboard numbers or guessed emails. Judge any list by the cost per decision-maker you actually reach, not the cost per row."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "You bought a list once. It had thousands of rows, every one with a phone and an email. A week later your team had reached receptionists, voicemail and people who left two years ago, and the bounce report was not pretty. So was buying a list the mistake, or was it that list?",
            "Most of the advice online says either 'never buy a list' or 'buy our database'. The honest answer is in between, and it depends on a few things you can check before you spend anything.",
          ],
        },
        {
          h2: "When a bought list is worth it",
          list: [
            { title: "It is built to your buyer profile.", text: "The titles, industry, company size and countries you actually sell to, not a broad category file." },
            { title: "Each contact was checked against the named person.", text: "The mobile reaches that person and the email belongs to them, and you know when that was checked." },
            { title: "It gives you a way past the gatekeeper.", text: "A direct mobile number reaches the decision-maker. A switchboard number reaches reception." },
            { title: "You contact people one to one.", text: "Calls and personal emails to a short list of buyers, not a bulk blast to everyone on the file." },
            { title: "You tested a sample first.", text: "You called and emailed a sample built to your brief and liked what you got." },
          ],
        },
        {
          h2: "When it is not worth it",
          list: [
            { title: "Generic files sold to many buyers.", text: "Everyone else selling to the same market is calling the same people." },
            { title: "No check dates.", text: "If nobody can tell you when a number or email was last confirmed, assume it was not." },
            { title: "'Phone' with no type.", text: "If the file does not say mobile, direct dial or switchboard, many rows are likely the main line." },
            { title: "Plans to bulk email the whole file.", text: "Sending mass email to bought addresses hurts your sender reputation and can break email rules." },
            { title: "No sample, or a showcase sample.", text: "A sample that is not built to your own target tells you nothing about your list." },
          ],
        },
        {
          h2: "Buy, build or custom-built: how they compare",
          table: {
            head: ["", "Pre-built list", "Build it yourself", "Custom-built list"],
            rows: [
              ["What you get", "A file of records by industry, role or region", "Whatever your team researches", "Contacts researched to your brief"],
              ["Fit to your buyers", "Broad; you filter after buying", "Exact, if you have the time", "Exact, set by your brief"],
              ["Phone numbers", "Often switchboards or desk lines", "As good as your sources", "Direct mobiles of the decision-makers at VitalHawks"],
              ["Who checks each contact", "Ask the seller", "Your team", "The provider, before delivery"],
              ["Your team's time", "Low to buy, high to clean", "High", "Low"],
              ["Cost", "Per record or per file", "Tools plus hours", "Per lead (₹29, or ₹36 / about $0.40 international, at VitalHawks)"],
              ["Can you test first?", "Sometimes", "Not needed", "Yes: 10 free leads at VitalHawks"],
            ],
          },
          paras: [
            "Whichever route you take, the fair way to compare them is the same: total cost, including your team's hours, divided by the number of decision-makers you actually reach.",
          ],
          links: [
            { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
            { name: "How to build a prospect list", path: "/how-to-build-a-prospect-list" },
          ],
        },
        {
          h2: "Five things to test in any sample before you buy",
          steps: [
            { title: "Is it built to your target?", text: "Check the titles, industry, company size and country match the people your team sells to." },
            { title: "What type is each phone number?", text: "Count the mobiles, direct dials and switchboards." },
            { title: "Do the mobiles reach the named person?", text: "Call ten of them and note who answers." },
            { title: "Are the people still in role?", text: "Spot-check that each person still has that title at that company." },
            { title: "Do the emails deliver?", text: "Send a few personal emails and watch for bounces." },
          ],
          paras: [
            "Then work out cost per person reached. If the sample holds up, the list is probably worth it. If it does not, you have spent nothing.",
          ],
          links: [
            { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
            { name: "Our 100% accuracy guarantee", path: "/verified-email-accuracy" },
          ],
        },
        {
          h2: "Using a bought list within the rules",
          paras: [
            "US: live B2B sales calls dialed by a person are generally allowed. Calls and texts to mobiles made with an autodialer or a prerecorded or AI voice need prior consent, and mobiles on the National Do Not Call Registry should be treated as personal and skipped. Honor every request to stop.",
            "UK: PECR and UK GDPR apply. Screen numbers against TPS and CTPS before calling, keep a record of why each person is relevant to what you sell, and tell them where you got their details if they ask.",
            "This is general information, not legal advice. Check your own process with counsel.",
          ],
          links: [
            { name: "US cold-calling rules for mobiles", path: "/b2b-cold-calling-mobile-rules" },
            { name: "UK B2B lead lists", path: "/b2b-data-uk" },
          ],
        },
        {
          h2: "Where VitalHawks fits",
          paras: [
            "VitalHawks is a mobile-number focused company. We build custom B2B lead lists around the direct mobile numbers of decision-makers, with a verified work email alongside, for teams selling into the US, UK and UAE. Each lead has the person's name, title and company, a direct mobile and a work email. Every mobile and work email is human-verified before delivery, and every list carries a 100% accuracy guarantee: any wrong number is replaced free within 48 hours. US mobiles are checked against the National Do Not Call Registry and UK mobiles against TPS and CTPS.",
            "It costs ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, down to ₹24 a lead on bigger packs, with no seats or credits. If you are not sure a bought list is worth it, do not take our word for it: ask for 10 free verified leads built to your brief, call them, and judge for yourself.",
          ],
          links: [
            { name: "Buy a custom B2B lead list", path: "/buy-b2b-lead-list" },
            { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
            { name: "Get 10 free verified leads", path: "/SampleList" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to test 10 verified leads before you buy any list?"
      ctaText="Tell us who you sell to. We build 10 verified leads to that brief for free, each with the decision-maker's direct mobile number and a work email, so you can call them and decide for yourself."
      related={[
        { name: "Buy a custom B2B lead list", path: "/buy-b2b-lead-list" },
        { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
        { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
        { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
      ]}
    />
  );
}
