import React from "react";
import GuidePage from "./GuidePage";

// Route: /executive-mobile-numbers
// Query targets: "how to find executive phone numbers", "C-suite direct dial
// numbers", "CEO mobile number list", "verified direct dials for C-suite".
// Methods and buyer checks only. No connect-rate or accuracy figures for other
// tools (none of our own to cite); offer facts as confirmed in GuidePage.jsx.

const faqs = [
  {
    q: "How do I find a CEO's or CFO's direct phone number?",
    a: "There are four usual routes: look the person up in a contact data tool and spend a credit to reveal the number, buy a list from a list seller, ask a researcher to find and check the numbers for you, or ask for an introduction. Whichever route you use, call a few numbers yourself before you buy at scale, because executive numbers go out of date faster than company data.",
  },
  {
    q: "Is a direct dial or a mobile number better for reaching executives?",
    a: "For a named executive, the direct mobile is usually the more direct route because it is the phone they carry. A direct dial rings a desk line, which senior people often leave to voicemail or an assistant. A switchboard number puts you through reception, which is the hardest way to reach a C-suite buyer.",
  },
  {
    q: "Why are executive phone numbers in data tools often wrong?",
    a: "Executives change roles, companies and numbers, and many tools fill phone fields from matching and inference rather than a check that the number belongs to that person today. A number can also be real but be a switchboard or an old desk line. Ask any provider how and when each number was checked.",
  },
  {
    q: "How much do executive mobile numbers cost?",
    a: "In self-serve tools you usually pay with credits, and phone reveals often cost more credits than emails. List sellers price per record. VitalHawks charges ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, and each lead has the decision-maker's direct mobile number, verified by our team, plus a verified work email.",
  },
  {
    q: "Can I get CEO and CFO mobile numbers in the US, UK and UAE?",
    a: "Yes. VitalHawks builds custom lists of decision-makers, including founders, CEOs, CFOs, COOs and other C-suite roles, for teams selling into the US, UK and UAE, filtered by your industry, company size and location.",
  },
  {
    q: "Is it legal to call executives on their mobile numbers?",
    a: "Rules depend on the country you call into and how you dial. In the US, calls to mobiles made with an autodialer or prerecorded message fall under the TCPA, and you should screen against the Do Not Call registry. In the UK, check numbers against the TPS and CTPS under PECR. This is general information, not legal advice; check your own process with counsel.",
  },
  {
    q: "How can I test executive mobile numbers before buying?",
    a: "Ask for 10 free verified leads built to the exact executive roles, industry and country you plan to call. Call the mobiles yourself, note who answers, check the people are still in role, and decide from there.",
  },
];

export default function ExecutiveMobileNumbers() {
  return (
    <GuidePage
      path="/executive-mobile-numbers"
      eyebrow="Reaching the C-suite by phone"
      h1="How to find executive phone numbers:"
      h1Accent="CEO, CFO and C-suite direct mobiles"
      shortAnswer="To reach a CEO, CFO or other executive by phone, you need their direct mobile number, not the switchboard or an old desk line. You can reveal numbers one by one in a data tool, buy a list, or get a custom list where our team verifies each mobile. Whichever you choose, call a small sample yourself before paying for hundreds of numbers."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "You bought credits, revealed 200 CEO phone numbers, and your reps spent the week talking to receptionists, executive assistants and voicemail boxes of people who left the company last year. Was the problem your pitch, or the numbers?",
            "Executive numbers are the hardest contact data to get right. Senior people guard their mobiles, move roles often, and their old desk lines stay with the company. That is why a list can have a phone on every row and still reach very few executives.",
          ],
        },
        {
          h2: "Four ways to get executive phone numbers",
          table: {
            head: ["", "Data tool credits", "List seller", "Custom team-verified list", "Warm introduction"],
            rows: [
              ["How it works", "Search a person, spend a credit to reveal the number", "Buy a file of records by role or industry", "A team researches your target executives and checks each mobile", "Someone who knows the executive connects you"],
              ["What you usually get", "Mix of mobiles, direct dials and HQ numbers", "Often HQ or desk numbers, age of data varies", "Direct mobile plus verified work email per lead", "A conversation, not a number"],
              ["Who checks the number", "You, after you pay", "Ask the seller", "The provider, before delivery", "Not needed"],
              ["How cost works", "Seats and credits; phone reveals often cost more", "Per record or per file", "Per lead (₹36, about $0.40, for international contacts at VitalHawks)", "Your time and network"],
              ["Best for", "Ad-hoc lookups by reps", "Broad, low-cost coverage", "Named executives in a defined ICP", "A few high-value accounts"],
            ],
          },
          paras: [
            "Most teams mix these. The question is which one gives you the most executives who actually answer, per dollar and per rep hour.",
          ],
        },
        {
          h2: "Why executive numbers go stale so fast",
          list: [
            { title: "Executives change jobs.", text: "The mobile usually goes with them, so the number may still work while the company and title on your list are wrong." },
            { title: "Desk lines stay behind.", text: "A direct dial belongs to the company. When the executive leaves, it rings someone else or nobody." },
            { title: "Tools fill gaps by matching.", text: "A phone field can be filled from another person, an old record or the company's main line. Ask whether each number was checked against the named person." },
            { title: "Assistants screen desk lines.", text: "Even a correct direct dial for a CEO often goes to an assistant or voicemail first." },
          ],
        },
        {
          h2: "How to check an executive phone list before you buy",
          steps: [
            { title: "Ask for a sample built to your target.", text: "Same titles, industry, company size and country you will call, not a showcase list." },
            { title: "Check the phone type.", text: "Mobile, direct dial or HQ. If every number is just 'phone', ask what it is." },
            { title: "Call five to ten numbers.", text: "Note who answers: the executive, an assistant, reception or a stranger." },
            { title: "Confirm they are still in role.", text: "Spot-check names on LinkedIn: right person, right title, same company." },
            { title: "Screen before you dial.", text: "US: Do Not Call registry and TCPA rules for mobiles. UK: TPS and CTPS under PECR." },
            { title: "Work out cost per executive reached.", text: "Total price divided by the numbers that pass your check, not by rows in the file." },
          ],
          links: [
            { name: "US cold-calling rules for mobiles", path: "/b2b-cold-calling-mobile-rules" },
            { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
          ],
        },
        {
          h2: "Where VitalHawks fits",
          paras: [
            "VitalHawks is a mobile-number focused company. We build custom lists of decision-makers, including founders, CEOs, CFOs, COOs, CIOs and CMOs, around their direct mobile numbers, with a verified work email alongside, for teams selling into the US, UK and UAE. Every mobile is verified by our team and backed by a 100% accuracy guarantee: on paid plans, every wrong direct mobile number is replaced free within 48 hours.",
            "It costs ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, with no seats or credits. If you are not sure, ask for 10 free verified leads for the executives you want to reach and call them yourself.",
          ],
          links: [
            { name: "CEO database", path: "/ceo-database" },
            { name: "CFO database", path: "/cfo-database" },
            { name: "COO database", path: "/coo-database" },
            { name: "B2B contact lists by role", path: "/b2b-contact-lists-by-role" },
            { name: "Pricing", path: "/Pricing" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to call 10 executive mobiles before you decide?"
      related={[
        { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
        { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
        { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
        { name: "B2B contact lists by role", path: "/b2b-contact-lists-by-role" },
      ]}
    />
  );
}
