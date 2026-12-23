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
    q: "Is a human-verified list better than a database tool?",
    a: "It is a different trade. A database gives your team access to search whenever they like. A human-verified list gives you a finished file where a person has checked each direct mobile and work email. If your reps would rather call than search, a list usually saves them hours. If they need to look people up all day, a database fits better.",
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
      h1Accent="Six data tools and a human-verified list, side by side"
      shortAnswer="Most mobile number providers are self-serve databases: you pay per user or per credit, and phone numbers often cost more credits than emails or sit on higher plans. A human-verified custom list works the other way round: you describe who you sell to, a person finds and checks each direct mobile, and you pay per lead. Which one suits you depends on whether your team wants to search a platform every day or wants finished lists to call."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "Your reps have a phone number on almost every row. So why do so many calls end at a receptionist, at the voicemail of someone who left last year, or at a number that just rings out?",
            "It sounds like the problem isn't how many numbers you have. It's how many of them ring the person you actually want to talk to, and how much of your reps' day goes on finding out which ones don't.",
            "So before you compare prices, it's worth asking two things of any provider: how do they charge for phone numbers, and who checks that the number is right?",
          ],
        },
        {
          h2: "How the main providers charge for phone numbers",
          table: {
            head: ["", "How you pay", "Phone numbers", "Who finds the person"],
            rows: [
              ["Apollo", "Per-user plans with a shared credit pool", "Paid in credits; the pricing page points to your account settings for the cost", "Your team searches the database"],
              ["Cognism", "Quote from sales; packages list 5 seats included", "1 credit reveals 1 contact", "Your team searches the database"],
              ["Lusha", "Per user, from $37.45 a month billed yearly", "5 credits per phone reveal, 1 per email", "Your team searches the database"],
              ["Kaspr", "Per user, from $49 a month", "Capped at 100 phone credits a month on Starter, 200 on Business", "Your team looks people up"],
              ["UpLead", "From $74 a month billed yearly, 170 credits", "1 credit unlocks a contact, phone included", "Your team searches the database"],
              ["RocketReach", "From $33 a month billed yearly", "Only on + Phone plans, from $75 a month billed yearly", "Your team runs each lookup"],
              ["VitalHawks", "₹29 per lead for India, ₹36 (about $0.40) international", "A direct mobile on every lead, human-verified", "We build the list to your brief"],
            ],
          },
          paras: [
            "Details for the other providers come from each one's own pricing page, checked on 12 December 2026. Plans and prices change, so check their pages before you buy. Our comparison pages link to each source.",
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
            { title: "What kind of number is it?", text: "Mobile, desk line or switchboard. If the export has no phone-type field, what are you really buying?" },
            { title: "Who checked it, and when?", text: "\"Verified\" with no person and no date behind it tells you very little." },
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
            "VitalHawks builds custom lists around the direct mobile numbers of decision-makers, with verified work emails alongside, for teams selling into India, the US, UK and UAE. Each mobile is human-verified before delivery, and wrong mobiles are replaced free on paid plans.",
          ],
          links: [
            { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
            { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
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
        { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
        { name: "Waterfall enrichment vs human-verified data", path: "/waterfall-enrichment-vs-hand-verified" },
        { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
      ]}
    />
  );
}
