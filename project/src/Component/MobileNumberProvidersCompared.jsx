import React from "react";
import GuidePage from "./GuidePage";

// Route: /mobile-number-providers-compared
// Query targets: "best mobile number data providers", "direct dial data
// providers 2026", "where to buy B2B mobile numbers".
// Rival facts come only from each vendor's own pricing page, checked on
// 12 December 2026 (same facts as the comparison pages). Copy follows
// Shiva's NEPQ / Chris Voss style: problem-first questions, labels,
// no-oriented questions, no hype.

const faqs = [
  {
    q: "Which provider has the best mobile numbers?",
    a: "There is no single answer, because coverage changes by country, industry and role. The fair test is to take the same 10 to 20 people you want to reach, get their numbers from each provider you are considering, and call them. Whichever reaches the most of the right people is the best one for your market.",
  },
  {
    q: "Why do phone numbers cost more than emails on some tools?",
    a: "Not every tool does this, but several price phone numbers higher. On their own pricing pages, checked on 12 December 2026, Lusha charges 5 credits for a phone reveal against 1 for an email, and RocketReach includes phone numbers only on its + Phone plans.",
  },
  {
    q: "Is a verified list better than a database tool?",
    a: "It is a different trade. A database gives your team access to search whenever they like. A verified list gives you a finished file where our team has verified each direct mobile number and work email. If your reps would rather call than search, a list usually saves them hours. If they need to look people up all day, a database fits better.",
  },
  {
    q: "How much does a verified direct mobile cost with VitalHawks?",
    a: "₹29 per verified lead for India contacts and ₹36 (about $0.40) for international contacts, less on bigger packs, with the direct mobile number and work email included. There are no seats or credits, and you can test 10 free verified leads first.",
  },
  {
    q: "What happens if a mobile number is wrong?",
    a: "Every list comes with a 100% accuracy guarantee: on paid plans, any direct mobile number that turns out to be wrong is replaced free within 48 hours.",
  },
  {
    q: "Which countries do you cover?",
    a: "VitalHawks builds custom lists for sales teams selling into India, the US, UK and UAE.",
  },
];

export default function MobileNumberProvidersCompared() {
  return (
    <GuidePage
      path="/mobile-number-providers-compared"
      eyebrow="Mobile number providers compared"
      h1="Where should you buy direct mobile numbers?"
      h1Accent="Six data tools and a verified list, side by side"
      shortAnswer="Most mobile number providers are self-serve databases: you pay per user or per credit, and phone numbers often cost more credits than emails or sit on higher plans. A verified custom list works the other way round: you describe who you sell to, our team finds and verifies each direct mobile number, and you pay per lead. Which one suits you depends on whether your team wants to search a platform every day or wants finished lists to call."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "Your list has a mobile number on almost every row. So why does your team keep reaching the wrong person?",
            "One number belongs to someone who has changed jobs. Another was never theirs. The next one is switched off. After enough wrong numbers, even a good salesperson stops trusting the list, and starts making fewer calls.",
            "More numbers will not fix that. Better accuracy will. So before you compare prices, ask every provider three things: how do you charge for a mobile number, who verifies that it belongs to the right person, and what happens when it is wrong?",
          ],
        },
        {
          h2: "How the main providers charge for phone numbers",
          table: {
            head: ["", "How you pay", "Phone numbers", "Who finds the person"],
            rows: [
              ["VitalHawks", "₹29 per lead for India, ₹36 (about $0.40) international", "A direct mobile on every lead, verified by our team", "We build the list to your brief"],
              ["Apollo", "Per-user plans with a shared credit pool", "9 credits for a phone number with email; an email alone uses 1", "Your team searches the database"],
              ["Cognism", "Quote from sales; packages list 5 seats included", "1 credit reveals 1 contact", "Your team searches the database"],
              ["Lusha", "Per user, from $37.45 a month billed yearly", "5 credits per phone reveal, 1 per email", "Your team searches the database"],
              ["Kaspr", "Per user, from $49 a month", "Capped at 100 phone credits a month on Starter, 200 on Business", "Your team looks people up"],
              ["UpLead", "From $74 a month billed yearly, 170 credits", "1 credit unlocks a contact, phone included", "Your team searches the database"],
              ["RocketReach", "From $33 a month billed yearly", "Only on + Phone plans, from $75 a month billed yearly", "Your team runs each lookup"],
            ],
          },
          paras: [
            "Details for the other providers come from each one's own pricing page, checked in December 2026. Plans and prices change, so check their pages before you buy. Our comparison pages link to each source.",
          ],
          links: [
            { name: "Apollo alternative", path: "/apollo-alternative" },
            { name: "Cognism alternative", path: "/cognism-alternative" },
            { name: "Lusha alternative", path: "/lusha-alternative" },
            { name: "Kaspr alternative", path: "/kaspr-alternative" },
            { name: "UpLead alternative", path: "/uplead-alternative" },
            { name: "RocketReach alternative", path: "/rocketreach-alternative" },
          ],
        },
        {
          h2: "Questions to ask any provider before you pay",
          steps: [
            { title: "Is it the person's own mobile number?", text: "Few people answer a desk phone now. Ask how many contacts on the list come with a direct mobile number." },
            { title: "Who checked it, and when?", text: "“Verified” means little if nobody can tell you how it was verified, or when." },
            { title: "What happens when a number is wrong?", text: "A provider that replaces wrong numbers is standing behind its data. One that doesn't is leaving the risk with you." },
            { title: "What does one number that reaches the person really cost?", text: "Divide what you pay by the numbers that pass your own test calls, not by the rows in the file." },
            { title: "Can you test it on your own market first?", text: "A demo file of someone else's prospects won't tell you how the data holds up for the people you sell to." },
          ],
        },
        {
          h2: "When a database tool is the better fit",
          paras: [
            "If your reps work inside a prospecting platform every day, look people up one at a time and want sequences in the same place, a database tool may suit you better. That's a fair choice.",
            "A custom list fits when you'd rather your reps spent their hours on calls, not on searching, exporting and checking numbers.",
          ],
        },
        {
          h2: "Where VitalHawks fits",
          paras: [
            "VitalHawks builds custom lists around the direct mobile numbers of decision-makers, with verified work emails alongside, for teams selling into India, the US, UK and UAE. Each mobile is verified by our team before delivery, and wrong mobiles are replaced free on paid plans.",
          ],
          links: [
            { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
            { name: "Business contact vs landline number", path: "/direct-dial-vs-mobile" },
            { name: "Pricing", path: "/Pricing" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to call 10 of them first?"
      ctaText="Tell us who you sell to. We'll build 10 verified leads with direct mobiles for free, so you can call them yourself before you decide anything."
      related={[
        { name: "B2B telemarketing data", path: "/b2b-telemarketing-data" },
        { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
        { name: "Business contact vs landline number", path: "/direct-dial-vs-mobile" },
        { name: "Waterfall enrichment vs team-verified data", path: "/waterfall-enrichment-vs-hand-verified" },
        { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
      ]}
    />
  );
}
