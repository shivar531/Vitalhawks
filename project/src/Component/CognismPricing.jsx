import React from "react";
import GuidePage from "./GuidePage";

// Route: /cognism-pricing
// Query targets: "Cognism pricing", "Cognism pricing 2026", "how much does Cognism cost",
// "Cognism Diamond Data price", "Cognism credits".
// Cognism facts come ONLY from Cognism's own pages, checked 18 Dec 2026:
//   https://www.cognism.com/pricing (no published prices; Sales Prospecting Standard and Pro,
//     5 seats included in each; 1 credit = 1 revealed contact; credits per seat, more can be
//     bought; viewing a revealed contact is free; same credits across platform, Enrich and API;
//     credit used again only if the contact changes jobs; Pro adds premium mobile filter,
//     on-demand mobile verification, intent data; CRM Enrichment standalone or add-on)
//   https://help.cognism.com/hc/en-gb/articles/11964159607698-Diamond-Data-and-Diamonds-on-Demand
//     (Diamond Data = phone-verified mobiles, re-verified every 18 months; a Diamond package is
//     required; Diamonds-on-Demand outcomes; example success rates UK 10-15%, US 15-20%)
// The pricing page does not state contract length, billing terms, or whether a phone
// reveal costs more than an email. Do not add third-party price estimates.

const SOURCE_PRICING = "https://www.cognism.com/pricing";
const SOURCE_DIAMOND =
  "https://help.cognism.com/hc/en-gb/articles/11964159607698-Diamond-Data-and-Diamonds-on-Demand";
const CHECKED = "18 December 2026";

const faqs = [
  {
    q: "How much does Cognism cost?",
    a: `Cognism does not publish prices. Its pricing page (checked ${CHECKED}) says pricing is tailored to the product you need, your team setup and how you use the platform, and asks you to talk to sales for a quote. Sales Prospecting comes in two packages, Standard and Pro, and each lists 5 seats included.`,
  },
  {
    q: "What is the difference between Cognism Standard and Pro?",
    a: "Per Cognism's pricing page, Standard covers core prospecting. Pro adds advanced targeting, intent data (Bombora topics), on-demand mobile verification, a premium mobile filter and enhanced dashboards. Cognism marks Pro as its most popular package.",
  },
  {
    q: "How do Cognism credits work?",
    a: "Cognism says one credit is used per revealed contact, whether you reveal, enrich or export it. Each seat includes a credit allocation and you can buy more. Viewing a contact you already revealed is free, and a credit is used again only if that contact changes jobs. The same credits work across the platform, Enrich and the API.",
  },
  {
    q: "What is Cognism Diamond Data?",
    a: "Cognism's help centre describes Diamond Data as contacts whose mobile numbers have been phone-verified, re-verified every 18 months. A Diamond package is required. With Diamonds-on-Demand you flag priority prospects for Cognism's team to verify; each request comes back Diamond Verified, Improved, or No improvement.",
  },
  {
    q: "Is Cognism priced per user?",
    a: "Cognism's packages list 5 seats included, and each seat comes with its own credit allocation. The pricing page does not give a price per extra seat, so ask your Cognism rep how seats, credits and contract length are priced together.",
  },
  {
    q: "Does Cognism have a free trial?",
    a: "Cognism's pricing page does not offer a free plan or self-serve trial. It points to a free data sample and to talking with sales.",
  },
  {
    q: "How does VitalHawks pricing compare with Cognism?",
    a: "They are different products. Cognism is a platform your team uses, on a quote with seats and credits. VitalHawks builds one finished list to your brief, built around direct mobile numbers of decision-makers with verified work emails alongside, checked by hand. It costs $1.25 per lead on the 3,000-lead plan, with no seats or credits, and you keep the file.",
  },
  {
    q: "Can I test VitalHawks before paying?",
    a: "Yes. Ask for 10 free verified leads built to your target roles, industry and country. Call the mobiles, check the emails, and compare them with Cognism's sample for the same people.",
  },
];

export default function CognismPricing() {
  return (
    <GuidePage
      path="/cognism-pricing"
      eyebrow="Pricing explained"
      h1="How much does Cognism cost?"
      h1Accent="Packages, credits, and what you pay per mobile"
      shortAnswer={`Cognism does not publish a price. Its pricing page (checked ${CHECKED}) says every quote is tailored to the product, your team setup and your usage. Sales Prospecting comes in Standard and Pro, each with 5 seats included, and one credit reveals one contact. Phone-verified mobiles (Diamond Data) need a Diamond package, and Pro adds on-demand mobile verification. To compare, divide your quote by the mobiles your team will actually use.`}
      offerLine="If what you need is decision-makers to call for one campaign rather than a platform for the year, there is another way to buy. VitalHawks builds custom lists around the direct mobile numbers of decision-makers, with verified work emails alongside, for teams selling into the US, UK and UAE. Every mobile and email is checked by hand, accuracy is 95% at delivery, and the price is $1.25 per lead on the 3,000-lead plan."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "You want direct mobiles for UK or US decision-makers, Cognism keeps coming up, and the pricing page has no numbers. To get one you book a call, and the quote depends on seats, credits and package.",
            "That is fine if you plan to run a data platform all year. If you need a few thousand people to call for one campaign, it helps to know what drives the quote before the call. Here is what Cognism itself publishes.",
          ],
        },
        {
          h2: "What Cognism says about its packages and credits",
          paras: [
            `Everything in this section comes from Cognism's own pages, checked on ${CHECKED}. We have not used third-party price estimates.`,
          ],
          list: [
            { title: "Prices:", text: "not published. Pricing is tailored to the product, team setup and usage; you get a quote from sales." },
            { title: "Standard:", text: "core prospecting, 5 seats included." },
            { title: "Pro:", text: "5 seats included, plus advanced targeting, intent data, a premium mobile filter, on-demand mobile verification and enhanced dashboards." },
            { title: "Credits:", text: "1 credit per revealed, enriched or exported contact. Each seat includes credits; more can be bought." },
            { title: "Re-use:", text: "viewing a contact you already revealed is free. A credit is used again only if the contact changes jobs." },
            { title: "Phone vs email:", text: "the pricing page does not list a different credit cost for phone numbers." },
            { title: "Diamond Data:", text: "phone-verified mobile numbers, re-verified every 18 months. A Diamond package is required." },
            { title: "Diamonds-on-Demand:", text: "you flag priority prospects for verification. Cognism's help article gives example success rates of 10-15% Diamond verified in the UK and 15-20% in the US." },
            { title: "Not stated:", text: "contract length, monthly vs annual billing, price per extra seat and add-on prices." },
          ],
          links: [
            { name: "Cognism pricing page", path: SOURCE_PRICING, note: `checked ${CHECKED}` },
            { name: "Cognism help: Diamond Data and Diamonds-on-Demand", path: SOURCE_DIAMOND, note: `checked ${CHECKED}` },
          ],
        },
        {
          h2: "What actually drives a Cognism quote",
          paras: [
            "Because there is no list price, the questions you bring to the sales call matter more than the number on the first quote.",
          ],
          table: {
            head: ["Cost driver", "What Cognism publishes", "What to ask your rep"],
            rows: [
              ["Package", "Standard or Pro", "Which mobile features are in Standard, and which only in Pro?"],
              ["Seats", "5 included in each package", "What does each extra seat cost, and can seats share credits?"],
              ["Credits", "1 per revealed contact; allocation per seat", "How many credits per seat, and what do extra credits cost?"],
              ["Verified mobiles", "Diamond Data needs a Diamond package", "Is Diamond included in my quote, and how many Diamond contacts exist in my segment?"],
              ["Contract", "Not stated", "How long is the term, how is it billed, and what happens to unused credits?"],
            ],
          },
        },
        {
          h2: "How to work out your real cost per mobile",
          paras: [
            "A quote only becomes comparable once you turn it into a cost per usable mobile number. Four steps:",
          ],
          steps: [
            { title: "Get the yearly total.", text: "Add seats, package, Diamond access and any add-ons for the full contract term." },
            { title: "Count the mobiles you will reveal.", text: "Not the database size: the decision-makers in your segment your team will actually pull over that term." },
            { title: "Test connect rates.", text: "Call 20 revealed mobiles in your segment. Note how many ring the named decision-maker, and how many are wrong, dead or a switchboard." },
            { title: "Divide.", text: "Yearly total ÷ mobiles that reached the right person = your cost per usable mobile. Compare that with $1.25 per lead for a list where each direct mobile is checked by hand." },
          ],
        },
        {
          h2: "Cognism platform vs a per-lead list",
          table: {
            head: ["", "Cognism (per its own pages)", "VitalHawks custom list"],
            rows: [
              ["What you buy", "A prospecting platform, enrichment and API", "A finished list built to your brief"],
              ["Price", "Not published; quote from sales", "$1.25 per lead on the 3,000-lead plan"],
              ["How you pay", "Package with 5 seats and credits per seat", "Per lead, one order at a time"],
              ["Mobiles", "Phone-verified Diamond Data with a Diamond package", "Built around direct mobile numbers, each checked by hand"],
              ["Who builds the list", "Your team, using filters and credits", "Our research team, from your brief"],
              ["Turnaround", "Instant export once you have access", "Within 48 hours of your brief"],
              ["Try first", "Free data sample via sales", "10 free verified leads to your brief"],
            ],
          },
          paras: [
            "To keep this honest: Cognism is a strong platform, and for a team that prospects every day across the UK and Europe, a yearly contract can work out cheaper per contact than any list. A 3,000-lead order with VitalHawks is $3,750, paid once, with no seats to renew. The right answer depends on how many mobiles you will really use, and how many of them reach the right person.",
          ],
        },
        {
          h2: "When Cognism is worth it, and when a list fits better",
          list: [
            { title: "Cognism fits when", text: "several reps prospect every day, you want intent data and CRM enrichment in one platform, and you sell mainly into the UK and Europe at scale." },
            { title: "A list fits when", text: "you need a few thousand decision-makers to call for one campaign or one new market such as the US or UAE, you do not want an annual contract, or your buyers are hard to find in databases." },
            { title: "Not sure?", text: "Ask Cognism for its data sample and ask us for 10 free leads on the same segment. Call both and count the mobiles that reach the right person." },
          ],
          links: [
            { name: "Cognism alternative", path: "/cognism-alternative" },
            { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
            { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
            { name: "Pricing", path: "/Pricing" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to test 10 leads before you sign a yearly contract?"
      related={[
        { name: "Cognism alternative", path: "/cognism-alternative" },
        { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
        { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
        { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
      ]}
    />
  );
}
