import React from "react";
import GuidePage from "./GuidePage";

// Route: /rocketreach-pricing
// Query targets: "RocketReach pricing", "RocketReach pricing 2026", "how much does RocketReach cost",
// "RocketReach phone credits", "RocketReach cost per contact", "RocketReach Pro + Phone price".
// RocketReach facts come ONLY from RocketReach's own pages, checked December 2026:
//   https://rocketreach.co/pricing (Essentials / Pro + Phone / Ultimate + Phone, annual and monthly
//     prices, lookups and exports per plan, team per-seat prices for a team of 2)
//   https://knowledgebase.rocketreach.co/hc/en-us/articles/23024457785243-What-are-RocketReach-Credits
//     ("Searching does not use credits"; "If no verified email address or phone number is found,
//     no credit is used"; Premium credits unlock phone; no rollover on annual plans)
//   https://rocketreach.co/resources/unlimitedcredits-faq/ (annual "unlimited" lookups: fair use,
//     monthly limit of 10,000 lookups; exports are separate credits)
// Do not add third-party estimates or connect rates.

const SOURCE_PRICING = "https://rocketreach.co/pricing";
const SOURCE_CREDITS =
  "https://knowledgebase.rocketreach.co/hc/en-us/articles/23024457785243-What-are-RocketReach-Credits";
const SOURCE_UNLIMITED = "https://rocketreach.co/resources/unlimitedcredits-faq/";
const CHECKED = "December 2026";

const faqs = [
  {
    q: "How much does RocketReach cost?",
    a: `RocketReach's pricing page (checked ${CHECKED}) lists three individual plans. Essentials is $33 a month billed yearly ($399 a year) or $69 billed monthly. Pro + Phone is $75 a month billed yearly ($899 a year) or $119 billed monthly. Ultimate + Phone is $142 a month billed yearly ($1,699 a year) or $209 billed monthly. Team plans are priced per seat, from $32 to $135 a seat a month billed yearly for a team of 2.`,
  },
  {
    q: "Which RocketReach plan includes phone numbers?",
    a: "Only the + Phone plans. Essentials covers emails only. Pro + Phone and Ultimate + Phone include mobile and direct phone numbers, and RocketReach's help centre says a phone number does not cost an extra credit on those plans.",
  },
  {
    q: "Are RocketReach lookups really unlimited?",
    a: "On annual plans, RocketReach lists unlimited lookups, subject to a fair use policy and a monthly limit of 10,000 lookups. Exports are counted separately: 1,200 a year on Essentials, 3,600 on Pro + Phone and 20,000 on Ultimate + Phone. Monthly plans have a fixed number of lookups: 100, 250 or 1,000 a month.",
  },
  {
    q: "What counts as an export on RocketReach?",
    a: "RocketReach says CSV downloads, bulk lookups, uploading a list, API lookups and pushing data to a CRM all use export credits. So if you want a list you can load into a dialer or CRM, the export cap is the number that matters.",
  },
  {
    q: "What does one contact with a phone number cost on RocketReach?",
    a: "Dividing RocketReach's own prices by its export allowance for one user: about $0.25 on Pro + Phone billed yearly, about $0.48 on Pro + Phone billed monthly, about $0.08 on Ultimate + Phone billed yearly and about $0.21 on Ultimate + Phone billed monthly. That is the cost per contact exported, not per number that reaches the right person.",
  },
  {
    q: "Does RocketReach charge a credit if no data is found?",
    a: "No. RocketReach's help centre says that if no verified email address or phone number is found, no credit is used. It also says getting both an email and a phone number for every contact is not guaranteed.",
  },
  {
    q: "Do unused RocketReach credits roll over?",
    a: "RocketReach's help centre says credits on annual plans do not roll over, while monthly plans bought on its website do roll over.",
  },
  {
    q: "How does VitalHawks pricing compare with RocketReach?",
    a: "They are different products. RocketReach is a self-serve lookup tool your team searches and exports from. VitalHawks builds one finished list to your brief, built around direct mobile numbers of decision-makers with verified work emails alongside, each checked by hand. It costs $1.25 per lead on the 3,000-lead plan, with no seats or credits. Per contact, RocketReach is cheaper on paper.",
  },
  {
    q: "Can I test VitalHawks before paying?",
    a: "Yes. Ask for 10 free verified leads built to your target roles, industry and country. Call the mobiles, check the emails, and compare them with what RocketReach returns for the same people.",
  },
];

export default function RocketReachPricing() {
  return (
    <GuidePage
      path="/rocketreach-pricing"
      eyebrow="Pricing explained"
      h1="How much does RocketReach cost?"
      h1Accent="Plans, phone numbers, and the cost per contact"
      shortAnswer={`RocketReach's pricing page (checked ${CHECKED}) lists Essentials at $33, Pro + Phone at $75 and Ultimate + Phone at $142 a month billed yearly ($69, $119 and $209 billed monthly). Phone numbers come only on the + Phone plans. Annual plans list unlimited lookups under a fair use policy, but exports to CSV or a CRM are capped: 3,600 a year on Pro + Phone and 20,000 on Ultimate + Phone. So a Pro + Phone user billed yearly pays about $0.25 per exported contact.`}
      offerLine="If what you need is a few thousand decision-makers to call rather than a lookup tool for each rep, there is another way to buy. VitalHawks builds custom lists around the direct mobile numbers of decision-makers, with verified work emails alongside, for teams selling into the US, UK and UAE. Every mobile and email is checked by hand, accuracy is 95% at delivery, and the price is $1.25 per lead on the 3,000-lead plan."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "RocketReach publishes its prices, which is more than most data vendors do. The question is which number on that page you will actually hit first. Is it the lookups, the exports, or the plan you need before phone numbers show up at all?",
            "That is worth working out before you pick a plan. Here is what RocketReach itself publishes, and how to turn it into a cost per contact you can call.",
          ],
        },
        {
          h2: "What RocketReach says about its plans and credits",
          paras: [
            `Everything in this section comes from RocketReach's own pages, checked in ${CHECKED}. We have not used third-party price estimates. Prices are per user.`,
          ],
          list: [
            { title: "Essentials:", text: "$33 a month billed yearly ($399 a year) or $69 billed monthly. Emails only, no phone numbers. 1,200 exports a year; on monthly billing, 100 lookups and 100 exports a month." },
            { title: "Pro + Phone:", text: "$75 a month billed yearly ($899 a year) or $119 billed monthly. Mobile and direct phone numbers included. 3,600 exports a year; on monthly billing, 250 lookups and 250 exports a month." },
            { title: "Ultimate + Phone:", text: "$142 a month billed yearly ($1,699 a year) or $209 billed monthly. Phone numbers, intent and healthcare data. 20,000 exports a year; on monthly billing, 1,000 lookups and 1,000 exports a month." },
            { title: "Team plans:", text: "per seat, for a team of 2: $32, $72 or $135 a seat a month billed yearly ($66, $113 or $199 monthly). Lookup and export limits are not listed on the pricing page." },
            { title: "Unlimited lookups:", text: "annual plans only, subject to a fair use policy and a monthly limit of 10,000 lookups." },
            { title: "Exports:", text: "CSV downloads, bulk lookups, list uploads, API lookups and CRM pushes all use export credits." },
            { title: "No data, no charge:", text: "if no verified email or phone number is found, no credit is used. Getting both an email and a phone for every contact is not guaranteed." },
            { title: "Rollover:", text: "none on annual plans; monthly plans bought on the website roll over." },
          ],
          links: [
            { name: "RocketReach pricing page", path: SOURCE_PRICING, note: `checked ${CHECKED}` },
            { name: "RocketReach help: what are credits", path: SOURCE_CREDITS, note: `checked ${CHECKED}` },
            { name: "RocketReach unlimited lookups FAQ", path: SOURCE_UNLIMITED, note: `checked ${CHECKED}` },
          ],
        },
        {
          h2: "What a contact with a phone number really costs on RocketReach",
          paras: [
            "To load contacts into a dialer or CRM you need exports, so the useful number is price per export. Using RocketReach's own prices for one user, on the plans that include phone numbers, and assuming every export is used:",
          ],
          table: {
            head: ["Plan, one user", "Price", "Exports", "Cost per exported contact"],
            rows: [
              ["Pro + Phone, billed yearly", "$899 a year", "3,600 a year", "about $0.25"],
              ["Pro + Phone, billed monthly", "$119 a month", "250 a month", "about $0.48"],
              ["Ultimate + Phone, billed yearly", "$1,699 a year", "20,000 a year", "about $0.08"],
              ["Ultimate + Phone, billed monthly", "$209 a month", "1,000 a month", "about $0.21"],
            ],
          },
        },
        {
          h2: "Before you count on those numbers",
          paras: [
            "On paper, a RocketReach export costs a fraction of one VitalHawks lead. Whether that holds for you depends on four things the price does not tell you.",
          ],
          steps: [
            { title: "Is the number a mobile?", text: "Pro + Phone covers mobile and direct phone numbers. A direct dial can be a desk line. Check what share of contacts in your segment come back with the decision-maker's own mobile." },
            { title: "Does it reach the right person?", text: "Call 20 exported numbers. Note how many ring the named decision-maker and how many are wrong or dead. That rate is your real cost per usable mobile." },
            { title: "Does every contact have a phone?", text: "RocketReach says both an email and a phone for every contact is not guaranteed. Count how many exports in your segment carry a phone number at all." },
            { title: "Who does the work?", text: "Your team still builds the search, picks the people, exports and cleans the list. Put a price on those hours next to the plan price." },
          ],
        },
        {
          h2: "RocketReach plan vs a per-lead list",
          table: {
            head: ["", "RocketReach (per its own pages)", "VitalHawks custom list"],
            rows: [
              ["What you buy", "A self-serve lookup tool: search, extension, API, exports", "A finished list built to your brief"],
              ["Price", "Phone numbers from $75 a month billed yearly (Pro + Phone)", "$1.25 per lead on the 3,000-lead plan"],
              ["How you pay", "Per user, with export caps: 3,600 or 20,000 a year", "Per lead, one order at a time, no seats"],
              ["Phone numbers", "Mobile and direct phone numbers on + Phone plans", "Built around direct mobile numbers, each checked by hand"],
              ["Who builds the list", "Your team, from searches and lookups", "Our research team, from your brief, in 48 hours"],
              ["Wrong numbers", "See RocketReach's current terms", "Wrong mobile numbers replaced free on paid plans"],
              ["Try first", "See RocketReach's free plan terms", "10 free verified leads to your brief"],
            ],
          },
          paras: [
            "To keep this honest: per contact, RocketReach is cheaper. A 3,000-lead order with VitalHawks is $3,750; one Pro + Phone user billed yearly costs $899 and can export up to 3,600 contacts. The difference is what you get for it. One is a tool your team searches and exports from; the other is 3,000 decision-makers already found, each with a direct mobile number and a work email checked by hand.",
          ],
        },
        {
          h2: "When RocketReach is worth it, and when a list fits better",
          list: [
            { title: "RocketReach fits when", text: "your team prospects every day, wants published self-serve pricing, and is happy to build and clean its own lists." },
            { title: "A list fits when", text: "you need a few thousand decision-makers to call for one campaign or a new market such as the UK or UAE, you want each number checked as a mobile that reaches the right person, or nobody on the team has time to build the list." },
            { title: "Not sure?", text: "Run both tests on the same segment: RocketReach on a small plan and 10 free leads from us. Count how many mobiles reach the right person." },
          ],
          links: [
            { name: "RocketReach alternative", path: "/rocketreach-alternative" },
            { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
            { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
            { name: "Pricing", path: "/Pricing" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to test 10 leads before you pick a RocketReach plan?"
      related={[
        { name: "RocketReach alternative", path: "/rocketreach-alternative" },
        { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
        { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
        { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
      ]}
    />
  );
}
