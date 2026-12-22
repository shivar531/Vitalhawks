import React from "react";
import GuidePage from "./GuidePage";

// Route: /snov-io-pricing
// Query targets: "Snov.io pricing", "Snov.io pricing 2026", "Snov.io price increase",
// "Snov.io phone number cost", "Snov.io enrichment tokens".
// Snov.io facts come ONLY from Snov.io's own pages, checked 22 Dec 2026:
//   https://snov.io/pricing (Trial free: 50 credits, 100 recipients, 25 tokens; Starter $49/mo,
//     $36.75/mo billed yearly, 1,500 credits, 5,000 recipients, 100 tokens; Pro S $119/mo,
//     $89.25/mo billed yearly, 5,000 credits, 25,000 recipients, 150 tokens; Pro M $219/mo,
//     50,000 recipients; Pro L $419/mo, 100,000 recipients; Ultra $799/mo, 200,000 recipients,
//     750 tokens; Custom Ultra via sales. Phone number from 10 tokens, email 5 tokens,
//     verification 0.5 token; $0.02 per token; charged only if data is found (AI enrichments
//     charged per search). Credits expire every 30 days but roll over on annual plan or with
//     plan renewal enabled. Cancel, upgrade or downgrade anytime.)
//   https://snov.io/knowledgebase/faqs-enrichment-tokens/ (updated 15 Dec 2026: unused plan
//     tokens do not roll over; token packages of 1,000 to 50,000, valid 90 days; Trial tokens
//     reset to 25 each month)
// Yearly prices for Pro M, Pro L and Ultra, and credits/tokens for Pro M and Pro L, are not
// stated on the page read: do not calculate or add them. Earlier prices ($39 Starter, $99 Pro S,
// $738 Ultra) were on snov.io/pricing when we checked on 12 Dec 2026.

const SOURCE_PRICING = "https://snov.io/pricing";
const SOURCE_TOKENS = "https://snov.io/knowledgebase/faqs-enrichment-tokens/";
const CHECKED = "22 December 2026";

const faqs = [
  {
    q: "How much does Snov.io cost in 2026?",
    a: `Per Snov.io's pricing page (checked ${CHECKED}), there is a free Trial, then Starter at $49 a month ($36.75 a month billed yearly) with 1,500 credits, and Pro S at $119 a month ($89.25 billed yearly) with 5,000 credits. Pro M is $219 a month, Pro L $419 and Ultra $799. Custom Ultra is priced by sales.`,
  },
  {
    q: "Did Snov.io raise its prices?",
    a: "Yes. When we checked snov.io/pricing on 12 December 2026, Starter was $39 a month with 1,000 credits, Pro S was $99 a month and Ultra was $738. On 22 December 2026 the same page showed Starter at $49 with 1,500 credits, Pro S at $119 and Ultra at $799. Many review sites still quote the older prices.",
  },
  {
    q: "How much does a phone number cost on Snov.io?",
    a: "Phone numbers are not paid for with credits. They use enrichment tokens, starting at 10 tokens per phone number, and Snov.io prices tokens at $0.02 each. By our working that is from about $0.20 per phone number found, on top of the plan. Snov.io says you are only charged when data is found.",
  },
  {
    q: "How many phone numbers do Snov.io plans include?",
    a: "Starter includes 100 enrichment tokens, Pro S 150 and Ultra 750. At 10 tokens per number, that covers up to 10, 15 and 75 phone numbers a month. Beyond that you buy token packages, which Snov.io says are valid for 90 days.",
  },
  {
    q: "Do unused Snov.io credits and tokens roll over?",
    a: "Snov.io says unused credits expire every 30 days but can roll over on an annual plan or with plan renewal turned on. Its token FAQ (updated 15 December 2026) says unused plan tokens do not roll over, and Trial tokens reset to 25 each month.",
  },
  {
    q: "Does Snov.io have a free plan?",
    a: "Yes. The Trial gives 50 credits, 100 recipients and 25 enrichment tokens each month and does not end. It leaves out bulk search, export, integrations and the API, and 25 tokens covers about two phone numbers.",
  },
  {
    q: "Is Snov.io cheaper than VitalHawks?",
    a: "Per phone number found, yes: from about $0.20 in tokens plus the plan, against $1.25 per lead with VitalHawks. They are different things. Snov.io is software your team runs, and it does not say whether a number is a mobile or whether it reaches the named person. VitalHawks delivers a finished list built around direct mobile numbers of decision-makers, with verified work emails alongside, each checked by hand, at 95% accuracy at delivery.",
  },
  {
    q: "Can I test VitalHawks before paying?",
    a: "Yes. Ask for 10 free verified leads built to your target roles, industry and country. Call the mobiles, check the emails, and compare them with the numbers Snov.io finds for the same people.",
  },
];

export default function SnovPricing() {
  return (
    <GuidePage
      path="/snov-io-pricing"
      eyebrow="Pricing explained"
      h1="How much does Snov.io cost?"
      h1Accent="2026 plans, the price rise, and what a phone number costs"
      shortAnswer={`Snov.io's paid plans start at $49 a month ($36.75 billed yearly) for Starter with 1,500 credits, then Pro S at $119 ($89.25 yearly), up to Ultra at $799 a month, per its pricing page checked ${CHECKED}. That is up from $39, $99 and $738 when we checked on 12 December. Phone numbers are paid separately in enrichment tokens: from 10 tokens a number at $0.02 a token, so from about $0.20 per number found, on top of the plan.`}
      offerLine="If what you need is decision-makers to call, there is another way to buy. VitalHawks builds custom lists around the direct mobile numbers of decision-makers, with verified work emails alongside, for teams selling into the US, UK and UAE. Every mobile and email is checked by hand, accuracy is 95% at delivery, and the price is $1.25 per lead on the 3,000-lead plan."
      sections={[
        {
          h2: "Snov.io plans and prices",
          paras: [
            `Everything in this table comes from Snov.io's own pricing page, checked on ${CHECKED}. Where the page does not state a figure, we say so rather than estimate it.`,
          ],
          table: {
            head: ["Plan", "Monthly", "Billed yearly (per month)", "Credits", "Enrichment tokens"],
            rows: [
              ["Trial", "Free", "Free", "50", "25"],
              ["Starter", "$49", "$36.75", "1,500", "100"],
              ["Pro S", "$119", "$89.25", "5,000", "150"],
              ["Pro M", "$219", "Not stated", "Not stated", "Not stated"],
              ["Pro L", "$419", "Not stated", "Not stated", "Not stated"],
              ["Ultra", "$799", "Not stated", "Not stated", "750"],
              ["Custom Ultra", "Ask sales", "Ask sales", "From 200,000", "750"],
            ],
          },
          links: [
            { name: "Snov.io pricing page", path: SOURCE_PRICING, note: `checked ${CHECKED}` },
          ],
        },
        {
          h2: "What changed in December 2026",
          paras: [
            "Snov.io raised its prices this month. Many review and comparison pages still show the old figures, so check the date on any price you read.",
          ],
          table: {
            head: ["Plan", "12 Dec 2026", "22 Dec 2026"],
            rows: [
              ["Starter (monthly)", "$39, 1,000 credits", "$49, 1,500 credits"],
              ["Starter (billed yearly)", "$29.25 a month", "$36.75 a month"],
              ["Pro S (monthly)", "$99, 5,000 credits", "$119, 5,000 credits"],
              ["Pro S (billed yearly)", "$74.25 a month", "$89.25 a month"],
              ["Ultra (monthly)", "$738", "$799"],
            ],
          },
        },
        {
          h2: "How phone numbers are charged: enrichment tokens",
          paras: [
            "Credits cover email finding and other core actions. Phone numbers use a separate balance called enrichment tokens. This is the part most buyers miss when they compare plans.",
          ],
          list: [
            { title: "Cost per number:", text: "from 10 tokens per phone number. An email address is 5 tokens and an email check is 0.5 token." },
            { title: "Token price:", text: "$0.02 per token, so from about $0.20 per phone number (our working)." },
            { title: "Only when found:", text: "Snov.io says you are charged for enrichment only if data is found. AI enrichments are charged per search." },
            { title: "Included tokens:", text: "Starter 100, Pro S 150, Ultra 750 - up to 10, 15 and 75 phone numbers a month." },
            { title: "Rollover:", text: "unused plan tokens do not roll over. Token packages (1,000 to 50,000 tokens) are valid for 90 days." },
            { title: "Not stated:", text: "whether a number is a mobile, a direct dial or a switchboard, or whether anyone checks it reaches the named person." },
          ],
          links: [
            { name: "Snov.io enrichment tokens FAQ", path: SOURCE_TOKENS, note: "updated 15 December 2026" },
          ],
        },
        {
          h2: "What 1,000 phone numbers would cost",
          paras: [
            "A worked example, using only the figures above. Say you want to call 1,000 decision-makers next month and you are on Starter.",
          ],
          steps: [
            { title: "Plan:", text: "$49 for the month, which includes 100 tokens (up to 10 phone numbers)." },
            { title: "Extra tokens:", text: "the other 990 numbers need at least 9,900 tokens. At $0.02 a token that is about $198, bought as packages that last 90 days." },
            { title: "Total:", text: "roughly $247 for up to 1,000 numbers found, if every number costs the minimum 10 tokens." },
            { title: "Then test them:", text: "call 20 of the numbers and count how many ring the named person. Divide your total by the numbers that do. That is your real cost per usable mobile." },
          ],
        },
        {
          h2: "Snov.io vs a per-lead list",
          table: {
            head: ["", "Snov.io (per its own pages)", "VitalHawks custom list"],
            rows: [
              ["What you buy", "Software: email finder, verifier, campaigns, CRM", "A finished list built to your brief"],
              ["Price", "From $49 a month, plus tokens for phones", "$1.25 per lead on the 3,000-lead plan"],
              ["Phone numbers", "From 10 tokens ($0.20) per number found", "A direct mobile on every lead"],
              ["Who checks the number", "Not stated", "Our research team, by hand"],
              ["Who builds the list", "Your team, with filters and credits", "Us, from your roles, industry and country"],
              ["Try first", "Free Trial: 50 credits, 25 tokens", "10 free verified leads to your brief"],
            ],
          },
          paras: [
            "To be fair to Snov.io: per number found, it is much cheaper than we are, and for email-led outbound with built-in campaigns it is good value. The difference is who checks the number. If your team calls, what matters is how many numbers reach the decision-maker, not how many were found.",
          ],
        },
        {
          h2: "When Snov.io fits, and when a list fits better",
          list: [
            { title: "Snov.io fits when", text: "you mainly send cold email, want finding, verifying and sequencing in one tool, and only need a few phone numbers a month." },
            { title: "A list fits when", text: "your team cold calls, you need direct mobiles for hundreds or thousands of decision-makers in the US, UK or UAE, and you would rather not check each number yourself." },
            { title: "Not sure?", text: "Use Snov.io's free Trial on 2 people and ask us for 10 free leads on the same segment. Call both and count who picks up." },
          ],
          links: [
            { name: "Snov.io alternative", path: "/snov-io-alternative" },
            { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
            { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
            { name: "Pricing", path: "/Pricing" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it hurt to test 10 direct mobiles before you buy more tokens?"
      related={[
        { name: "Snov.io alternative", path: "/snov-io-alternative" },
        { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
        { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
        { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
      ]}
    />
  );
}
