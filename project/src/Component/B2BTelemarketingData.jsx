import React from "react";
import GuidePage from "./GuidePage";

// Route: /b2b-telemarketing-data
// Query targets: "B2B telemarketing data", "telemarketing lists for B2B",
// "best telemarketing data providers 2026", "B2B calling list".
// Buyer checks and methods only. No prices, connect rates or accuracy figures
// for other providers. Compliance lines mirror ColdCallingMobileRules.jsx and
// B2BDataUK.jsx (general information, not legal advice).

const faqs = [
  {
    q: "What is B2B telemarketing data?",
    a: "B2B telemarketing data is a calling list of business decision-makers: the person's name, job title and company, plus a phone number your team can dial. The part that decides whether the list works is the phone number. A direct mobile reaches the named person, a direct dial reaches a desk line, and a switchboard number reaches reception.",
  },
  {
    q: "What should a good B2B telemarketing list include?",
    a: "Each row should have the decision-maker's name, title and company, a phone number labelled by type (mobile, direct dial or switchboard), a work email, the company's industry, size and location, and the date the number was last checked. US numbers should be screened against the National Do Not Call Registry and UK numbers against TPS and CTPS before you dial.",
  },
  {
    q: "Where can I buy B2B telemarketing data?",
    a: "There are three usual sources: self-serve data tools where you spend credits to reveal phone numbers, list brokers who sell files by industry or role, and custom list services that research your exact target accounts and check each number. Whichever you choose, ask for a sample built to your own target and call it before you buy at scale.",
  },
  {
    q: "Is it legal to telemarket to businesses?",
    a: "In general, live B2B sales calls dialed by a person are allowed. In the US, the TCPA's tightest limits are on calls to mobiles made with an autodialer or a prerecorded or AI voice, which need prior consent, and mobiles on the Do Not Call Registry should be treated as personal. In the UK, PECR applies and you should screen numbers against TPS and CTPS. This is general information, not legal advice.",
  },
  {
    q: "Why do so many telemarketing list numbers not reach the decision-maker?",
    a: "Many phone fields hold the company's main line or an old desk number, and people change jobs while their record stays the same. A list can show a phone on every row and still connect your callers to very few of the people named on it. Ask how and when each number was checked against that person.",
  },
  {
    q: "How much does B2B telemarketing data cost?",
    a: "Tools charge seats and credits, brokers usually price per record or per file, and custom services price per lead. VitalHawks charges $1.25 per lead on the 3,000-lead plan, and each lead has the decision-maker's direct mobile number checked by hand plus a verified work email. Compare cost per person reached, not cost per row.",
  },
  {
    q: "Can I get B2B calling lists for the US, UK and UAE?",
    a: "Yes. VitalHawks builds custom calling lists of decision-makers in the US, UK and UAE, filtered by your industry, company size, location and job titles. US mobiles are checked against the National Do Not Call Registry and UK mobiles against TPS and CTPS before delivery.",
  },
  {
    q: "How can I test a telemarketing list before buying?",
    a: "Ask for 10 free verified leads built to the exact roles, industry and country your team calls. Dial the mobiles, note who answers, check the people are still in role, and decide from there.",
  },
];

export default function B2BTelemarketingData() {
  return (
    <GuidePage
      path="/b2b-telemarketing-data"
      eyebrow="Calling lists for B2B sales teams"
      h1="B2B telemarketing data:"
      h1Accent="what to buy, and how to check it first"
      shortAnswer="B2B telemarketing data is a calling list of business decision-makers with a phone number your team can dial. What decides whether it works is the number: a direct mobile reaches the named person, a direct dial reaches a desk, and a switchboard reaches reception. Before you buy, check the phone type on every row, when each number was last checked, and that US numbers are screened against Do Not Call and UK numbers against TPS and CTPS, then call a small sample yourself."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "Your callers had a full list and a good script, and by Wednesday most of the dials had gone to receptionists, voicemail and people who left the company two years ago. Was the problem the callers, or the list?",
            "Telemarketing is the channel where bad data shows up fastest. An email that bounces costs you nothing you can see. A wrong number costs a caller's time on every single dial, and your best callers notice first.",
          ],
        },
        {
          h2: "What a B2B telemarketing list should include",
          list: [
            { title: "The named decision-maker.", text: "Name, job title and company, matched to the people who actually buy what you sell." },
            { title: "A phone number with its type.", text: "Mobile, direct dial or switchboard. If the file only says 'phone', ask what it is." },
            { title: "A check date.", text: "When the number was last confirmed against that person, not when the record was created." },
            { title: "A verified work email.", text: "So callers can follow up after a call or a voicemail." },
            { title: "Company filters you can call against.", text: "Industry, size, location and time zone, so callers can plan when to dial." },
            { title: "Do-not-call screening.", text: "US: National Do Not Call Registry. UK: TPS and CTPS. Plus your own internal do-not-call list." },
          ],
        },
        {
          h2: "Three ways to get B2B telemarketing data",
          table: {
            head: ["", "Data tool credits", "List broker", "Custom hand-checked list"],
            rows: [
              ["How it works", "Search people and spend credits to reveal phone numbers", "Buy a file of records by industry, role or region", "A team researches your target accounts and checks each mobile"],
              ["What phone you usually get", "Mix of mobiles, direct dials and main lines", "Often main lines or desk numbers; data age varies", "Direct mobile of the decision-maker, plus a verified work email"],
              ["Who checks the number", "You, after you pay", "Ask the broker", "The provider, before delivery"],
              ["Do-not-call screening", "Usually your job", "Ask the broker", "US DNC and UK TPS/CTPS checked before delivery at VitalHawks"],
              ["How cost works", "Seats and credits", "Per record or per file", "Per lead ($1.25 at VitalHawks on 3,000 leads)"],
              ["Best for", "Reps looking up a few people a day", "Wide, low-cost coverage", "A calling team working a defined ICP"],
            ],
          },
          paras: [
            "Most teams use more than one. The fair way to compare them is cost per conversation with the named person, not cost per row in the file.",
          ],
        },
        {
          h2: "How to check a telemarketing list before you buy",
          steps: [
            { title: "Ask for a sample built to your target.", text: "The same titles, industry, company size and country your callers will dial, not a showcase list." },
            { title: "Check the phone type on every row.", text: "Count how many are mobiles, direct dials and switchboards." },
            { title: "Call ten numbers.", text: "Note who answers: the named person, an assistant, reception or a stranger." },
            { title: "Spot-check that people are still in role.", text: "Right person, right title, same company." },
            { title: "Confirm the screening.", text: "Ask which do-not-call lists were checked, and when. Keep your own do-not-call list too." },
            { title: "Work out cost per person reached.", text: "Total price divided by the numbers that reach the named person." },
          ],
          links: [
            { name: "US cold-calling rules for mobiles", path: "/b2b-cold-calling-mobile-rules" },
            { name: "UK B2B lead lists and TPS checks", path: "/b2b-data-uk" },
            { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
          ],
        },
        {
          h2: "The rules, in plain words",
          paras: [
            "US: live B2B sales calls dialed by a person are generally allowed. The TCPA's tightest limits are on calls and texts to mobiles made with an autodialer or a prerecorded or AI voice, which need prior consent. Many decision-makers use one mobile for work and personal life, so skip mobiles on the National Do Not Call Registry and honor every request to stop. Some states have stricter telemarketing laws of their own.",
            "UK: PECR applies to sales calls. Screen numbers against TPS and CTPS before you dial, and keep your own list of people who asked not to be called.",
            "This is general information, not legal advice. Check your own calling process with counsel.",
          ],
        },
        {
          h2: "Where VitalHawks fits",
          paras: [
            "VitalHawks is a mobile-number focused company. We build custom calling lists around the direct mobile numbers of decision-makers, with a verified work email alongside, for teams selling into the US, UK and UAE. Each mobile is checked by hand before delivery, accuracy is 95% at delivery, and wrong mobiles are replaced free on paid plans. US mobiles are checked against the National Do Not Call Registry and UK mobiles against TPS and CTPS.",
            "It costs $1.25 per lead on the 3,000-lead plan, with no seats or credits. If you are not sure, ask for 10 free verified leads for the people your team calls, dial them, and judge for yourself.",
          ],
          links: [
            { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
            { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
            { name: "Pricing", path: "/Pricing" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to dial 10 verified mobiles before you buy a list?"
      related={[
        { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
        { name: "US cold-calling rules for mobiles", path: "/b2b-cold-calling-mobile-rules" },
        { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
        { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
      ]}
    />
  );
}
