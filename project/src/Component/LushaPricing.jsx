import React from "react";
import GuidePage from "./GuidePage";

// Route: /lusha-pricing
// Query targets: "Lusha pricing", "Lusha pricing 2026", "how much does Lusha cost",
// "Lusha phone credits cost", "Lusha credits per phone number".
// Lusha facts come ONLY from Lusha's own pages, checked 17 Dec 2026:
//   https://www.lusha.com/pricing/ (modified 9 Dec 2026: plan prices, credits per month,
//     email reveal 1 credit, phone reveal 5 credits, rollover rules, "teams larger than 5 users")
//   https://www.lusha.com/blog/how-lusha-credits-work/ (published 15 Oct 2026, updated 15 Dec 2026:
//     no charge when nothing is found; Starter credits reset; annual credits expire at cycle end)
// Lusha's pricing page does not say whether plan prices are per user, and lists one
// "phone number" rate with no separate mobile rate. Do not add third-party estimates.

const SOURCE_PRICING = "https://www.lusha.com/pricing/";
const SOURCE_CREDITS = "https://www.lusha.com/blog/how-lusha-credits-work/";
const CHECKED = "17 December 2026";

const faqs = [
  {
    q: "How much does Lusha cost?",
    a: `Lusha's pricing page (checked ${CHECKED}) lists Free, Starter, Pro, Premium and Scale. Billed yearly, Starter is $37.45 a month ($449.10 a year) with 400 credits a month, Pro is $52.45 a month ($629.10 a year) with 600 credits, and Premium is $299.95 a month ($3,599.10 a year) with 3,400 credits. Billed monthly they are $49.90, $69.90 and $399.90. Scale is custom pricing through sales.`,
  },
  {
    q: "How many credits does a phone number cost on Lusha?",
    a: "Lusha says revealing a phone number costs 5 credits and revealing a verified email costs 1 credit. Its pricing page lists one rate for phone numbers and does not price mobile numbers separately.",
  },
  {
    q: "How many phone numbers can I get on each Lusha plan?",
    a: "Using Lusha's own figures and spending every credit on phone reveals: about 8 a month on Free (40 credits), 80 a month on Starter (400 credits), 120 a month on Pro (600 credits) and 680 a month on Premium (3,400 credits). If you also reveal the email for each person, that is 1 more credit per contact.",
  },
  {
    q: "Do unused Lusha credits roll over?",
    a: "It depends on the plan and billing. Lusha says on monthly billing, Pro and Premium credits roll over up to twice the monthly allowance, while Free and Starter credits reset each cycle. On annual plans all credits arrive up front and expire at the end of the year.",
  },
  {
    q: "Does Lusha charge if no phone number is found?",
    a: "Lusha's credits guide (updated 15 December 2026) says a lookup that finds nothing is not charged. You spend credits on what is revealed, not on what is searched.",
  },
  {
    q: "Is Lusha priced per user?",
    a: "Lusha's pricing page does not say per user on the plan cards. Its FAQ asks teams larger than 5 users to contact sales and says more seats come with higher plan tiers, so ask Lusha how many users your plan covers before you compare costs.",
  },
  {
    q: "How does VitalHawks pricing compare with Lusha?",
    a: "They are different products. Lusha is a tool your team uses to reveal contacts one at a time or in bulk with credits. VitalHawks builds one finished list to your brief, built around direct mobile numbers of decision-makers with verified work emails alongside, checked by hand. It costs $1.25 per lead on the 3,000-lead plan, with no credits or seats, and you keep the file. Per phone reveal, Lusha is cheaper on paper.",
  },
  {
    q: "Can I test VitalHawks before paying?",
    a: "Yes. Ask for 10 free verified leads built to your target roles, industry and country. Call the mobiles, check the emails, and compare them with what Lusha's free plan returns for the same people.",
  },
];

export default function LushaPricing() {
  return (
    <GuidePage
      path="/lusha-pricing"
      eyebrow="Pricing explained"
      h1="How much does Lusha cost?"
      h1Accent="Plans, credits, and what a phone number uses"
      shortAnswer={`Lusha's pricing page (checked ${CHECKED}) lists a Free plan with 40 credits a month, then Starter at $37.45, Pro at $52.45 and Premium at $299.95 a month billed yearly ($49.90, $69.90 and $399.90 billed monthly), with 400, 600 and 3,400 credits a month. Scale is custom. A phone number reveal costs 5 credits and an email costs 1, so Pro covers up to 120 phone reveals a month. Annual credits expire at the end of the year.`}
      offerLine="If what you need is decision-makers to call for one campaign rather than a lookup tool for the year, there is another way to buy. VitalHawks builds custom lists around the direct mobile numbers of decision-makers, with verified work emails alongside, for teams selling into the US, UK and UAE. Every mobile and email is checked by hand, accuracy is 95% at delivery, and the price is $1.25 per lead on the 3,000-lead plan."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "Lusha's extension is quick when you need one number from one profile. Then the campaign grows to a few thousand decision-makers, and every phone reveal takes 5 credits. How many people can you actually call on the plan you are paying for?",
            "That is worth working out before you upgrade. Here is what Lusha itself publishes about plans and credits, and how to turn it into a cost per phone number.",
          ],
        },
        {
          h2: "What Lusha says about its plans and credits",
          paras: [
            `Everything in this section comes from Lusha's own pages, checked on ${CHECKED}. We have not used third-party price estimates.`,
          ],
          list: [
            { title: "Free:", text: "40 credits a month, with the browser extension and CRM integrations. Credits reset each cycle." },
            { title: "Starter:", text: "$37.45 a month billed yearly ($449.10 a year) or $49.90 billed monthly, 400 credits a month." },
            { title: "Pro:", text: "$52.45 a month billed yearly ($629.10 a year) or $69.90 billed monthly, 600 credits a month." },
            { title: "Premium:", text: "$299.95 a month billed yearly ($3,599.10 a year) or $399.90 billed monthly, 3,400 credits a month." },
            { title: "Scale:", text: "custom pricing through Lusha's sales team." },
            { title: "Email:", text: "revealing a verified email costs 1 credit." },
            { title: "Phone:", text: "revealing a phone number costs 5 credits. Lusha lists no separate rate for mobile numbers." },
            { title: "No match:", text: "Lusha says a lookup that finds nothing is not charged." },
            { title: "Rollover:", text: "on monthly billing, Pro and Premium credits roll over up to twice the monthly allowance; Free and Starter reset. On annual plans, credits arrive up front and expire at the end of the year." },
            { title: "Seats:", text: "the plan cards do not say per user. Lusha asks teams larger than 5 users to contact sales." },
          ],
          links: [
            { name: "Lusha pricing page", path: SOURCE_PRICING, note: `checked ${CHECKED}` },
            { name: "Lusha: How Lusha credits work", path: SOURCE_CREDITS, note: `checked ${CHECKED}` },
          ],
        },
        {
          h2: "What a phone number really costs on Lusha",
          paras: [
            "Lusha prices in credits, so the useful number is phone reveals per year, not dollars per month. Using Lusha's own figures for yearly billing, and assuming every credit goes on phone reveals:",
          ],
          table: {
            head: ["Plan (billed yearly)", "Price per year", "Credits per year", "Phone reveals, at 5 credits each", "Cost per phone reveal"],
            rows: [
              ["Free", "$0", "480", "about 96", "$0"],
              ["Starter", "$449.10", "4,800", "960", "about $0.47"],
              ["Pro", "$629.10", "7,200", "1,440", "about $0.44"],
              ["Premium", "$3,599.10", "40,800", "8,160", "about $0.44"],
            ],
          },
        },
        {
          h2: "Before you count on those numbers",
          paras: [
            "On paper, a Lusha phone reveal costs well under half of one VitalHawks lead. Whether that holds for you depends on four things the price does not tell you.",
          ],
          steps: [
            { title: "Is the number a mobile?", text: "Lusha prices every phone number the same. Check how many reveals in your segment are personal mobiles of the decision-maker, and how many are office lines or switchboards." },
            { title: "Does it reach the right person?", text: "Call 20 revealed numbers. Note how many ring the named decision-maker, how many are wrong or dead. That rate is your real cost per usable mobile." },
            { title: "Is the person in the database at all?", text: "Lookups work best on people with active online profiles. Many owners and directors at manufacturers, clinics and regional firms have little online presence, so there may be nothing to reveal." },
            { title: "Will you use the credits?", text: "Annual credits expire at the end of the year, and Starter credits reset every month. A one-off campaign on a yearly plan can leave credits unused." },
          ],
        },
        {
          h2: "Lusha plan vs a per-lead list",
          table: {
            head: ["", "Lusha (per its own pages)", "VitalHawks custom list"],
            rows: [
              ["What you buy", "A lookup tool: extension, prospecting, CRM sync", "A finished list built to your brief"],
              ["Price", "From $37.45 a month billed yearly (Starter)", "$1.25 per lead on the 3,000-lead plan"],
              ["How you pay", "Credits: 1 per email, 5 per phone number", "Per lead, one order at a time"],
              ["Phone numbers", "Whatever number the database holds, mobile or not", "Built around direct mobile numbers, each checked by hand"],
              ["Who builds the list", "Your team, one reveal at a time or in bulk", "Our research team, from your brief"],
              ["Unused allowance", "Annual credits expire at the end of the year", "Nothing to expire: you pay for the leads you order"],
              ["Try first", "Free plan, 40 credits a month", "10 free verified leads to your brief"],
            ],
          },
          paras: [
            "To keep this honest: per phone reveal, Lusha is cheaper. A 3,000-lead order with VitalHawks is $3,750; Lusha Premium billed yearly is $3,599.10 and covers up to 8,160 phone reveals. The difference is what you get for it. One is credits your team spends to find and check numbers; the other is 3,000 decision-makers already found, each with a direct mobile number and a work email checked by hand.",
          ],
        },
        {
          h2: "When Lusha is worth it, and when a list fits better",
          list: [
            { title: "Lusha fits when", text: "your reps look up a few contacts a day while browsing profiles, you want numbers pushed straight into your CRM, and the people you sell to keep active online profiles." },
            { title: "A list fits when", text: "you need a few thousand decision-makers to call for one campaign or one new market, your buyers are hard to find online, or you need to know each number is a mobile that reaches the right person." },
            { title: "Not sure?", text: "Run both tests on the same segment: Lusha's free plan and 10 free leads from us. Count how many mobiles reach the right person." },
          ],
          links: [
            { name: "Lusha alternative", path: "/lusha-alternative" },
            { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
            { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
            { name: "Pricing", path: "/Pricing" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to test 10 leads before you buy more credits?"
      related={[
        { name: "Lusha alternative", path: "/lusha-alternative" },
        { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
        { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
        { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
      ]}
    />
  );
}
