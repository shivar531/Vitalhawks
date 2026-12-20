import React from "react";
import GuidePage from "./GuidePage";

// Route: /kaspr-pricing
// Query targets: "Kaspr pricing", "Kaspr pricing 2026", "how much does Kaspr cost",
// "Kaspr phone credits", "Kaspr pricing UK", "Kaspr cost per phone number".
// Kaspr facts come ONLY from Kaspr's own pages, checked 20 Dec 2026:
//   https://kaspr.io/pricing/ (plans, per-user prices in USD/GBP/EUR, phone credits per month/year,
//     Organization = annual only, minimum 5 users; add-on credit packs; unlimited B2B email "fair use")
//   https://help.kaspr.io/en/articles/8800588-kaspr-pricing-and-subscription-plans
//     (says the lower price is annual billing, the higher one monthly)
//   https://help.kaspr.io/en/articles/8865905-what-are-credits
//     ("it will always cost 1 Phone Credit per lead"; "Kaspr focuses on providing you with the
//     direct mobile numbers of your leads. We may also provide company landlines.")
// Kaspr's pages do not say whether a credit is used when no number is found, or when rolled-over
// credits expire. Do not add third-party estimates or connect rates.

const SOURCE_PRICING = "https://kaspr.io/pricing/";
const SOURCE_PLANS = "https://help.kaspr.io/en/articles/8800588-kaspr-pricing-and-subscription-plans";
const SOURCE_CREDITS = "https://help.kaspr.io/en/articles/8865905-what-are-credits";
const CHECKED = "20 December 2026";

const faqs = [
  {
    q: "How much does Kaspr cost?",
    a: `Kaspr's pricing page (checked ${CHECKED}) lists Free, Starter, Business, Enterprise and Organization plans, priced per user. Starter is $49 a month per user billed yearly or $65 billed monthly (£39 or £51 in the UK). Business is $79 billed yearly or $99 billed monthly (£69 or £85). Enterprise is custom, and Organization is annual only with a minimum of 5 users.`,
  },
  {
    q: "How many phone credits do you get on each Kaspr plan?",
    a: "Per user, Kaspr lists 5 phone credits a month on Free, 100 a month (1,200 a year) on Starter and 200 a month (2,400 a year) on Business. Enterprise lists unlimited phone credits. Extra phone credits can be bought as add-on packs.",
  },
  {
    q: "How many credits does a phone number cost on Kaspr?",
    a: "Kaspr's help centre says it always costs 1 phone credit per lead, however many phone numbers that lead has. It also says Kaspr focuses on direct mobile numbers but may also provide company landlines.",
  },
  {
    q: "What does one Kaspr phone credit cost?",
    a: "Dividing Kaspr's own US prices by its phone credits for one user: about $0.49 on Starter billed yearly, $0.65 on Starter billed monthly, about $0.40 on Business billed yearly and about $0.50 on Business billed monthly. That is the cost per lead revealed, not per number that reaches the right person.",
  },
  {
    q: "Are Kaspr's B2B emails really unlimited?",
    a: "Paid plans list unlimited B2B (work) email credits, and Kaspr's pricing FAQ says this is subject to a fair use policy. The Free plan lists 15 B2B email credits a month. Direct (personal) emails use separate credits.",
  },
  {
    q: "Does Kaspr charge a credit if no phone number is found?",
    a: "Kaspr's pricing and credits pages do not say. Ask Kaspr before you plan a large campaign, because it changes the real cost per usable mobile.",
  },
  {
    q: "How does VitalHawks pricing compare with Kaspr?",
    a: "They are different products. Kaspr is a per-user tool your team uses to reveal contacts, mostly from LinkedIn, with monthly phone-credit caps. VitalHawks builds one finished list to your brief, built around direct mobile numbers of decision-makers with verified work emails alongside, checked by hand. It costs $1.25 per lead on the 3,000-lead plan, with no seats or credits. Per phone credit, Kaspr is cheaper on paper.",
  },
  {
    q: "Are UK mobile numbers checked against TPS and CTPS?",
    a: "On a VitalHawks list, yes: UK mobile numbers are checked against TPS and CTPS before delivery. The registers change, so screen again if you call weeks later. Kaspr's pricing page does not mention TPS or CTPS screening, so ask Kaspr how it handles it.",
  },
  {
    q: "Can I test VitalHawks before paying?",
    a: "Yes. Ask for 10 free verified leads built to your target roles, industry and country. Call the mobiles, check the emails, and compare them with what Kaspr's free plan returns for the same people.",
  },
];

export default function KasprPricing() {
  return (
    <GuidePage
      path="/kaspr-pricing"
      eyebrow="Pricing explained"
      h1="How much does Kaspr cost?"
      h1Accent="Plans, phone credits, and the cost per mobile"
      shortAnswer={`Kaspr's pricing page (checked ${CHECKED}) lists a Free plan, then Starter at $49 and Business at $79 per user a month billed yearly ($65 and $99 billed monthly; £39 and £69 a month billed yearly in the UK). Enterprise is custom. Phone credits are capped per user: 5 a month on Free, 100 on Starter and 200 on Business, and one credit reveals the phone numbers for one lead. So a Business user billed yearly pays about $0.40 per phone credit and gets up to 2,400 a year.`}
      offerLine="If what you need is decision-makers to call for one campaign rather than a LinkedIn tool for each rep, there is another way to buy. VitalHawks builds custom lists around the direct mobile numbers of decision-makers, with verified work emails alongside, for teams selling into the US, UK and UAE. Every mobile and email is checked by hand, accuracy is 95% at delivery, UK mobiles are checked against TPS and CTPS, and the price is $1.25 per lead on the 3,000-lead plan."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "Kaspr is quick when a rep wants one mobile number from one LinkedIn profile. Then the campaign grows to a few thousand decision-makers, and each user has 100 or 200 phone credits a month. How long would it take your team to reach everyone on the plan you are paying for?",
            "That is worth working out before you add seats. Here is what Kaspr itself publishes about plans and credits, and how to turn it into a cost per phone number.",
          ],
        },
        {
          h2: "What Kaspr says about its plans and credits",
          paras: [
            `Everything in this section comes from Kaspr's own pages, checked on ${CHECKED}. We have not used third-party price estimates. Prices are per user; Kaspr's help centre says the lower price is for annual billing.`,
          ],
          list: [
            { title: "Free:", text: "$0. 5 phone credits, 5 direct email credits and 15 B2B email credits a month." },
            { title: "Starter:", text: "$49 a month per user billed yearly or $65 billed monthly (£39 or £51). 100 phone credits a month (1,200 a year), 5 direct email credits a month, unlimited B2B emails, up to 12,000 exports a year." },
            { title: "Business:", text: "$79 a month per user billed yearly or $99 billed monthly (£69 or £85). 200 phone credits a month (2,400 a year), 200 direct email credits a month, unlimited B2B emails, up to 30,000 exports a year." },
            { title: "Enterprise:", text: "custom pricing, with unlimited phone credits listed." },
            { title: "Organization:", text: "annual subscription only, minimum 5 users, price through sales." },
            { title: "Phone credit:", text: "1 phone credit per lead, however many numbers that lead has. Kaspr says it focuses on direct mobiles but may also provide company landlines." },
            { title: "B2B emails:", text: "listed as unlimited on paid plans, subject to a fair use policy." },
            { title: "Add-ons:", text: "extra phone, direct email and export credits can be bought in packs; the per-credit price falls as packs get bigger." },
            { title: "Not stated:", text: "whether a credit is used when no number is found, and when rolled-over credits expire." },
          ],
          links: [
            { name: "Kaspr pricing page", path: SOURCE_PRICING, note: `checked ${CHECKED}` },
            { name: "Kaspr help: pricing and plans", path: SOURCE_PLANS, note: `checked ${CHECKED}` },
            { name: "Kaspr help: what are credits", path: SOURCE_CREDITS, note: `checked ${CHECKED}` },
          ],
        },
        {
          h2: "What a phone number really costs on Kaspr",
          paras: [
            "Kaspr prices per user with a phone-credit cap, so the useful numbers are phone credits per user and the price of each one. Using Kaspr's own US prices for one user, and assuming every phone credit is used:",
          ],
          table: {
            head: ["Plan, one user", "Price", "Phone credits", "Cost per phone credit"],
            rows: [
              ["Free", "$0", "5 a month", "$0"],
              ["Starter, billed yearly", "$588 a year", "1,200 a year", "about $0.49"],
              ["Starter, billed monthly", "$65 a month", "100 a month", "$0.65"],
              ["Business, billed yearly", "$948 a year", "2,400 a year", "about $0.40"],
              ["Business, billed monthly", "$99 a month", "200 a month", "about $0.50"],
            ],
          },
        },
        {
          h2: "Before you count on those numbers",
          paras: [
            "On paper, a Kaspr phone credit costs well under half of one VitalHawks lead. Whether that holds for you depends on four things the price does not tell you.",
          ],
          steps: [
            { title: "Is the number a mobile?", text: "Kaspr says it focuses on direct mobiles but may return a company landline, and both use the same credit. Check what share of reveals in your segment are the decision-maker's own mobile." },
            { title: "Does it reach the right person?", text: "Call 20 revealed numbers. Note how many ring the named decision-maker and how many are wrong or dead. That rate is your real cost per usable mobile." },
            { title: "Are your buyers on LinkedIn?", text: "Kaspr works from LinkedIn profiles. Many owners and directors at manufacturers, clinics, trades and regional firms have thin profiles or none, so there may be nothing to reveal." },
            { title: "How fast can you reach volume?", text: "One Business user gets 200 phone credits a month. Reaching 3,000 decision-makers means more users, add-on packs or about 15 months on one seat." },
          ],
        },
        {
          h2: "Kaspr plan vs a per-lead list",
          table: {
            head: ["", "Kaspr (per its own pages)", "VitalHawks custom list"],
            rows: [
              ["What you buy", "A LinkedIn prospecting tool: extension, lists, CRM sync", "A finished list built to your brief"],
              ["Price", "From $49 per user a month billed yearly (Starter)", "$1.25 per lead on the 3,000-lead plan"],
              ["How you pay", "Per user, with phone-credit caps: 100 or 200 a month", "Per lead, one order at a time, no seats"],
              ["Phone numbers", "Mostly direct mobiles, sometimes company landlines", "Built around direct mobile numbers, each checked by hand"],
              ["UK calling rules", "TPS and CTPS screening not mentioned on the pricing page", "UK mobiles checked against TPS and CTPS before delivery"],
              ["Who builds the list", "Your reps, from LinkedIn profiles", "Our research team, from your brief, in 48 hours"],
              ["Wrong numbers", "See Kaspr's current terms", "Wrong mobile numbers replaced free on paid plans"],
              ["Try first", "Free plan, 5 phone credits a month", "10 free verified leads to your brief"],
            ],
          },
          paras: [
            "To keep this honest: per phone credit, Kaspr is cheaper. A 3,000-lead order with VitalHawks is $3,750; two Kaspr Business users billed yearly cost $1,896 and cover up to 4,800 phone credits over the year. The difference is what you get for it. One is credits your reps spend while they find each person on LinkedIn; the other is 3,000 decision-makers already found, each with a direct mobile number and a work email checked by hand.",
          ],
        },
        {
          h2: "When Kaspr is worth it, and when a list fits better",
          list: [
            { title: "Kaspr fits when", text: "your reps prospect on LinkedIn every day, look up a handful of contacts at a time, and the people you sell to keep active LinkedIn profiles." },
            { title: "A list fits when", text: "you need a few thousand decision-makers to call for one campaign or one new market such as the UK or UAE, your buyers are hard to find on LinkedIn, or you need each number checked as a mobile that reaches the right person." },
            { title: "Not sure?", text: "Run both tests on the same segment: Kaspr's free plan and 10 free leads from us. Count how many mobiles reach the right person." },
          ],
          links: [
            { name: "Kaspr alternative", path: "/kaspr-alternative" },
            { name: "UK B2B data", path: "/b2b-data-uk" },
            { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
            { name: "Pricing", path: "/Pricing" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to test 10 leads before you add more Kaspr seats?"
      related={[
        { name: "Kaspr alternative", path: "/kaspr-alternative" },
        { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
        { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
        { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
      ]}
    />
  );
}
