import React from "react";
import GuidePage from "./GuidePage";

// Route: /direct-dial-vs-mobile
// Query targets: "direct dial vs mobile number", "what is a direct dial",
// "mobile vs switchboard", "which phone number should I buy for cold calling".
// Definitions and buyer checks only. No connect-rate figures (none of our own).

const faqs = [
  {
    q: "What is a direct dial?",
    a: "A direct dial is a phone number that rings one person's desk line at work without going through a receptionist or a phone menu. It is usually a landline or a VoIP line owned by the company.",
  },
  {
    q: "What is the difference between a direct dial and a mobile number?",
    a: "A direct dial rings a desk line at the office, so it only reaches the person when they are at that desk. A mobile number rings the phone the person carries, wherever they are working from. Both skip the switchboard; the mobile is the one that travels with them.",
  },
  {
    q: "What is a switchboard or HQ number?",
    a: "The main company number. It reaches a receptionist, an automated menu or a general line, and you have to ask to be put through. It is the easiest number to find and the hardest way to reach a specific decision-maker.",
  },
  {
    q: "Which number is best for B2B cold calling?",
    a: "If you want to speak to one named decision-maker, their direct mobile number is usually the most direct route, because it is the phone they carry. A direct dial is the next best option when the person works at a desk. A switchboard number is a last resort.",
  },
  {
    q: "How can I tell what kind of number a data provider gave me?",
    a: "Look for a phone-type field in the export (mobile, direct, work, HQ). If there is none, call a few numbers from a sample: a receptionist or menu means switchboard, a desk voicemail with the person's name usually means direct dial, and the person answering on the move usually means a mobile. Ask the provider how each type is labelled and checked.",
  },
  {
    q: "Are the numbers in VitalHawks lists mobiles or direct dials?",
    a: "VitalHawks is a mobile-number focused company. Every lead is built around the decision-maker's direct mobile number, checked by hand, with a verified work email alongside. Wrong mobile numbers are replaced free on paid plans.",
  },
  {
    q: "Can I test the mobile numbers before buying?",
    a: "Yes. Ask for 10 free verified leads built to your target roles, industry and country, call a few of the mobiles yourself, and decide from there.",
  },
];

export default function DirectDialVsMobile() {
  return (
    <GuidePage
      path="/direct-dial-vs-mobile"
      eyebrow="Phone data explained"
      h1="Direct dial vs mobile number vs switchboard:"
      h1Accent="which one reaches the decision-maker?"
      shortAnswer="A switchboard number reaches the company, a direct dial reaches a person's desk, and a direct mobile number reaches the person, wherever they are working. If you sell by phone to named decision-makers, the direct mobile is usually the number that gets you a conversation, so check which type a list really contains before you pay for it."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "Your reps dial a list of \"direct\" numbers and spend the morning talking to receptionists. By lunch they have left eight voicemails and spoken to one decision-maker. Is that a calling problem, or a number problem?",
            "It sounds like the list was sold by number count, not by number type. The type of number decides who answers.",
          ],
        },
        {
          h2: "The three kinds of business phone number",
          table: {
            head: ["", "Switchboard / HQ", "Direct dial", "Direct mobile"],
            rows: [
              ["Who picks up", "Reception, a menu or a general line", "The person, if they are at their desk", "The person, on the phone they carry"],
              ["Gatekeeper", "Yes, you ask to be put through", "Sometimes voicemail or an assistant", "Usually none"],
              ["Works for remote or hybrid staff", "No", "Only if the line is forwarded", "Yes"],
              ["Easy to find", "Very easy, it is on the website", "Harder", "Hardest, so it needs checking"],
              ["Best use", "Reaching the company in general", "Desk-based roles", "Reaching a named decision-maker"],
            ],
          },
          paras: [
            "Many data tools label every work phone as a 'direct' number. Before you buy, ask how each type is labelled and how it was checked, because a list full of switchboards costs your reps hours of hold music.",
          ],
        },
        {
          h2: "Why the number type matters more than the number count",
          paras: [
            "A list with a phone number on every row can still leave your reps calling reception desks. What matters is how many numbers ring the actual person you want, and whether those numbers are still theirs.",
            "People usually keep their mobile number when they change jobs, while a desk line stays with the company. That cuts both ways: the mobile still reaches them, but they may no longer be at the company on your list. Checking the person's current role is part of checking the number.",
          ],
        },
        {
          h2: "How to check a phone list before you buy",
          steps: [
            { title: "Ask for a sample built to your target.", text: "Not a showcase list. The same roles, industry and country you will actually call." },
            { title: "Look for a phone-type field.", text: "Mobile, direct, HQ. If every number is just 'phone', ask what it is." },
            { title: "Call five numbers yourself.", text: "Note who answers: the person, a desk voicemail, or a receptionist." },
            { title: "Check the people are still in role.", text: "Spot-check the names on LinkedIn: right person, right title, same company." },
            { title: "Ask what happens when a number is wrong.", text: "A replacement promise tells you the provider stands behind its data." },
            { title: "Work out the cost per number that reaches the person.", text: "Total price divided by the numbers that pass your check, not by rows in the file." },
          ],
        },
        {
          h2: "Where VitalHawks fits",
          paras: [
            "VitalHawks builds custom lists around direct mobile numbers of decision-makers, with verified work emails alongside, for teams selling into the US, UK and UAE. Each mobile is checked by hand before delivery, and wrong mobiles are replaced free on paid plans.",
          ],
          links: [
            { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
            { name: "What 95% verified accuracy means", path: "/verified-email-accuracy" },
            { name: "Pricing", path: "/Pricing" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to call 10 direct mobiles before you decide?"
      related={[
        { name: "How to get phone numbers for cold calling", path: "/how-to-get-phone-numbers-for-cold-calling" },
        { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
        { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
        { name: "How to build a prospect list", path: "/how-to-build-a-prospect-list" },
        { name: "Waterfall enrichment vs hand-verified data", path: "/waterfall-enrichment-vs-hand-verified" },
      ]}
    />
  );
}
