import React from "react";
import GuidePage from "./GuidePage";

// Route: /fullenrich-pricing
// Query targets: "FullEnrich pricing", "FullEnrich pricing 2026", "FullEnrich credits",
// "FullEnrich mobile number cost", "how much does FullEnrich cost per phone number".
// FullEnrich facts come ONLY from FullEnrich's own pricing page, checked 19 Dec 2026:
//   https://fullenrich.com/pricing.md (Free trial 50 credits, no card; Pro from $29/month
//   for 500 credits or $26/month billed yearly for 6,000 credits a year; Enterprise custom;
//   mobile phone 10 credits, work email 1, personal email 3, landline 0; nothing found costs
//   nothing; unused credits roll over 3 months on monthly plans, 12 months on annual plans;
//   unlimited users on every plan).
// Do not add third-party estimates. Re-check the page before changing any figure.

const SOURCE_PRICING = "https://fullenrich.com/pricing";
const CHECKED = "19 December 2026";

const faqs = [
  {
    q: "How much does FullEnrich cost?",
    a: `FullEnrich's pricing page (checked ${CHECKED}) lists a free trial with 50 credits and no card, a Pro plan from $29 a month for 500 credits (or $26 a month billed yearly for 6,000 credits a year), and custom Enterprise pricing. Pro scales by credit volume, up to $3,500 a month for 100,000 credits on monthly billing.`,
  },
  {
    q: "How many credits does a mobile number cost on FullEnrich?",
    a: "FullEnrich says a mobile phone costs 10 credits, a work email 1 credit and a personal email 3 credits. Landlines are returned free, with no credit spent.",
  },
  {
    q: "What does one mobile number cost on FullEnrich in dollars?",
    a: "Working from FullEnrich's own figures: on the $29 monthly tier (500 credits), a found mobile costs about $0.58. On the 10,000-credit monthly tier ($499) it is about $0.50, and on the 60,000-credit yearly tier ($2,784 a year) about $0.46. Add 1 credit if you also want the work email.",
  },
  {
    q: "Does FullEnrich charge if no mobile is found?",
    a: "No. FullEnrich's pricing page says a lookup that returns nothing costs nothing. You pay credits only for what it finds.",
  },
  {
    q: "Do FullEnrich credits roll over?",
    a: "FullEnrich says unused credits roll over for 3 months on monthly plans and 12 months on annual plans.",
  },
  {
    q: "Is FullEnrich priced per user?",
    a: "No. FullEnrich says every plan, including the free trial, has unlimited users.",
  },
  {
    q: "Does FullEnrich build the list for me?",
    a: "FullEnrich is an enrichment tool: you bring the contacts, and it looks for their emails and phone numbers across several data sources. Choosing the right companies and decision-makers is still your job. VitalHawks builds the list itself from your brief, with the direct mobile and work email of each decision-maker checked by hand.",
  },
  {
    q: "How does VitalHawks pricing compare with FullEnrich?",
    a: "Per mobile found, FullEnrich is cheaper: about $0.46 to $0.58 against $1.25 per lead on VitalHawks' 3,000-lead plan. The difference is what the price covers. With FullEnrich you supply the names and get only the mobiles it finds. With VitalHawks you get a finished list of decision-makers who match your brief, each with a direct mobile number and a work email checked by hand, 95% accurate at delivery.",
  },
  {
    q: "Can I test VitalHawks before paying?",
    a: "Yes. Ask for 10 free verified leads built to your target roles, industry and country. Run the same people through FullEnrich's free trial and compare how many mobiles ring the right person.",
  },
];

export default function FullEnrichPricing() {
  return (
    <GuidePage
      path="/fullenrich-pricing"
      eyebrow="Pricing explained"
      h1="How much does FullEnrich cost?"
      h1Accent="Plans, credits, and what a mobile number uses"
      shortAnswer={`FullEnrich's pricing page (checked ${CHECKED}) lists a free trial with 50 credits, then Pro from $29 a month for 500 credits ($26 a month billed yearly), with custom Enterprise pricing. A mobile number costs 10 credits and a work email 1, so on the $29 tier a found mobile works out to about $0.58. You supply the contacts; lookups that find nothing are free.`}
      offerLine="If you do not have the names yet, there is another way to buy. VitalHawks builds custom lists around the direct mobile numbers of decision-makers, with verified work emails alongside, for teams selling into the US, UK and UAE. Every mobile and email is checked by hand, accuracy is 95% at delivery, and the price is $1.25 per lead on the 3,000-lead plan."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "You have a spreadsheet of prospects and need their mobiles. FullEnrich checks several data providers one after another and charges only for what it finds, which sounds like the cheapest way to fill the column.",
            "Before you buy credits, it helps to know what a mobile really costs on each tier, and what the price does not include. Here is what FullEnrich itself publishes.",
          ],
        },
        {
          h2: "What FullEnrich says about its plans and credits",
          paras: [
            `Everything in this section comes from FullEnrich's own pricing page, checked on ${CHECKED}. We have not used third-party price estimates.`,
          ],
          list: [
            { title: "Free trial:", text: "$0, 50 credits to start, no credit card required." },
            { title: "Pro, monthly:", text: "from $29 a month for 500 credits, rising by volume: $55 for 1,000, $255 for 5,000, $499 for 10,000, up to $3,500 for 100,000 credits a month." },
            { title: "Pro, yearly:", text: "from $26 a month ($312 a year) for 6,000 credits a year, up to $3,150 a month for 1,200,000 credits a year." },
            { title: "Enterprise:", text: "custom pricing." },
            { title: "Mobile phone:", text: "10 credits." },
            { title: "Work email:", text: "1 credit. Personal email: 3 credits." },
            { title: "Landline:", text: "returned free, no credit spent." },
            { title: "No match:", text: "a lookup that returns nothing costs nothing." },
            { title: "Rollover:", text: "unused credits roll over 3 months on monthly plans and 12 months on annual plans." },
            { title: "Seats:", text: "unlimited users on every plan." },
          ],
          links: [
            { name: "FullEnrich pricing page", path: SOURCE_PRICING, note: `checked ${CHECKED}` },
          ],
        },
        {
          h2: "What a mobile number really costs on FullEnrich",
          paras: [
            "FullEnrich prices in credits, so the useful figure is cost per mobile found. Using FullEnrich's own tiers and assuming every credit goes on mobiles:",
          ],
          table: {
            head: ["Tier", "Price", "Credits", "Mobiles found, at 10 credits each", "Cost per mobile"],
            rows: [
              ["Pro monthly, 500 credits", "$29 a month", "500 a month", "up to 50 a month", "about $0.58"],
              ["Pro monthly, 10,000 credits", "$499 a month", "10,000 a month", "up to 1,000 a month", "about $0.50"],
              ["Pro yearly, 6,000 credits", "$312 a year", "6,000 a year", "up to 600 a year", "about $0.52"],
              ["Pro yearly, 60,000 credits", "$2,784 a year", "60,000 a year", "up to 6,000 a year", "about $0.46"],
            ],
          },
        },
        {
          h2: "Before you count on those numbers",
          paras: [
            "On paper, a FullEnrich mobile costs less than half of one VitalHawks lead. Whether that holds for you depends on four things the price does not tell you.",
          ],
          steps: [
            { title: "Do you have the right names?", text: "FullEnrich enriches the contacts you upload. Finding the right companies and the actual decision-makers, and keeping that list current, is still work your team does before any credit is spent." },
            { title: "How many will it find?", text: "You pay only for mobiles found, so the cost per mobile is fixed, but the number found is not. Run a sample of your own segment and note how many rows come back with a mobile." },
            { title: "Does the mobile reach the right person?", text: "Call 20 of the mobiles returned. Count how many ring the named decision-maker and how many are wrong or dead. That rate is your real cost per usable mobile." },
            { title: "What about owners with little online presence?", text: "Owners and directors at manufacturers, clinics and regional firms often appear in few data sources, so a waterfall may return nothing for them." },
          ],
        },
        {
          h2: "FullEnrich credits vs a per-lead list",
          table: {
            head: ["", "FullEnrich (per its own pricing page)", "VitalHawks custom list"],
            rows: [
              ["What you buy", "Enrichment of contacts you supply", "A finished list built to your brief"],
              ["Price", "From $29 a month for 500 credits", "$1.25 per lead on the 3,000-lead plan"],
              ["How you pay", "Credits: 10 per mobile, 1 per work email", "Per lead, one order at a time"],
              ["Who finds the decision-makers", "Your team", "Our research team, from your brief"],
              ["Mobile numbers", "Whatever its data sources return", "Built around direct mobile numbers, each checked by hand"],
              ["Users", "Unlimited users on every plan", "No seats: you keep the file"],
              ["Try first", "Free trial, 50 credits", "10 free verified leads to your brief"],
            ],
          },
          paras: [
            "To keep this honest: if you already have a clean list of the right people, FullEnrich is the cheaper way to add mobiles. A 3,000-lead order with VitalHawks is $3,750. The difference is what you get for it: credits that fill in a list you built, or 3,000 decision-makers already found, each with a direct mobile number and a work email checked by hand.",
          ],
        },
        {
          h2: "When FullEnrich is worth it, and when a list fits better",
          list: [
            { title: "FullEnrich fits when", text: "you already have the right names, for example from your CRM or a Sales Navigator search, and you want mobiles and emails added at a low cost per row." },
            { title: "A list fits when", text: "you do not have the names yet, you are opening a new market in the US, UK or UAE, or you need to know each mobile reaches the decision-maker before your team calls." },
            { title: "Not sure?", text: "Run both on the same segment: FullEnrich's 50 free credits and 10 free leads from us. Count how many mobiles reach the right person." },
          ],
          links: [
            { name: "Waterfall enrichment vs hand-verified data", path: "/waterfall-enrichment-vs-hand-verified" },
            { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
            { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
            { name: "Pricing", path: "/Pricing" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to test 10 leads before you buy more credits?"
      related={[
        { name: "Waterfall enrichment vs hand-verified data", path: "/waterfall-enrichment-vs-hand-verified" },
        { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
        { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
        { name: "Sales Navigator leads with direct mobiles", path: "/sales-navigator-email-list" },
      ]}
    />
  );
}
