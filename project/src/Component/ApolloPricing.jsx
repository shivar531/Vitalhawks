import React from "react";
import GuidePage from "./GuidePage";

// Route: /apollo-pricing
// Query targets: "Apollo pricing", "Apollo.io pricing 2026", "how much does Apollo cost",
// "Apollo credits mobile number", "Apollo mobile credits cost".
// Apollo facts come ONLY from Apollo's own pages, checked 17 Dec 2026:
//   https://www.apollo.io/insights/how-many-apollo-credits-do-i-have-left-before-i-run-a-large-enrichment-batch
//     (published 3 Sep 2026: plan table Free/Basic/Professional/Organization, credits per year,
//      1 credit for email + up to 8 more when a mobile is returned, phone waterfall 8-25 credits)
//   https://www.apollo.io/insights/more-information-on-what-they-are-paying-for-in-apollo-plan-detailsusage-walkthrough
//     (published 17 Sep 2026: credits pooled, expire each cycle, add-on credits recur)
//   https://docs.apollo.io/docs/api-pricing (people enrichment 1-9 credits; +8 when a mobile is returned)
// On 17 Dec 2026 Apollo's live pricing page named the plans Free, Basic, Professional and Custom,
// so the page tells readers to confirm current prices there. Do not add third-party estimates.

const SOURCE_CREDITS =
  "https://www.apollo.io/insights/how-many-apollo-credits-do-i-have-left-before-i-run-a-large-enrichment-batch";
const SOURCE_PLANS =
  "https://www.apollo.io/insights/more-information-on-what-they-are-paying-for-in-apollo-plan-detailsusage-walkthrough";
const SOURCE_API = "https://docs.apollo.io/docs/api-pricing";
const CHECKED = "17 December 2026";

const faqs = [
  {
    q: "How much does Apollo cost?",
    a: `Apollo's own article on credits (published September 2026, checked ${CHECKED}) lists four plans: Free at $0, Basic at $49 per user per month, Professional at $79 per user per month, and Organization at $119 per user per month with a 3-user minimum, all billed annually. Apollo's live pricing page now names the paid tiers Basic, Professional and Custom, so confirm the current price there before you buy.`,
  },
  {
    q: "How many credits does a mobile number cost on Apollo?",
    a: "Apollo says standard people enrichment uses 1 to 9 credits per person: 1 credit covers the demographic and email data, and up to 8 more are used when a mobile number is returned. If you use Apollo's phone waterfall, which checks other providers, Apollo says it typically runs 8 to 25 credits per record and can go above 45.",
  },
  {
    q: "How many credits come with each Apollo plan?",
    a: "Apollo's September 2026 plan table lists 900 credits a year on Free (75 a month), 30,000 a year on Basic, 48,000 on Professional and 72,000 on Organization. Credits are pooled across your team and granted at the start of each billing cycle.",
  },
  {
    q: "Do unused Apollo credits roll over?",
    a: "No. Apollo says unused credits expire at the end of each billing cycle and do not carry over. Extra credits you add are charged straight away and renew automatically every cycle until you remove them.",
  },
  {
    q: "How many mobile numbers can I get on Apollo Basic?",
    a: "Do the math with Apollo's own figures: 30,000 credits a year, at up to 9 credits for a person when a mobile is returned, is roughly 3,300 people with mobiles a year per Basic user, if every search returns a mobile. The real number depends on how many records in your segment have a mobile at all, so run your exact roles and countries on the free plan first.",
  },
  {
    q: "Is Apollo free?",
    a: "Apollo has a free plan. Its September 2026 plan table lists 900 credits a year (75 a month) on Free, and Apollo says free plans can connect Gmail accounts only. That is enough to test data quality on a small sample of your market.",
  },
  {
    q: "How does VitalHawks pricing compare with Apollo?",
    a: "They are different products. Apollo is a platform where your team searches and reveals contacts with credits. VitalHawks builds one finished list to your brief, built around direct mobile numbers of decision-makers with verified work emails alongside, human-verified. It costs ₹36 (about $0.40) per lead for international contacts and ₹29 for India contacts, with no seats or credits, and you keep the file.",
  },
  {
    q: "Can I test VitalHawks before paying?",
    a: "Yes. Ask for 10 free verified leads built to your target roles, industry and country. Call the mobiles, check the emails, and compare them with what Apollo's free plan returns for the same segment.",
  },
];

export default function ApolloPricing() {
  return (
    <GuidePage
      path="/apollo-pricing"
      eyebrow="Pricing explained"
      h1="How much does Apollo cost?"
      h1Accent="Plans, credits, and what a mobile number uses"
      shortAnswer={`Apollo's own September 2026 plan table lists Free ($0), Basic ($49 per user per month), Professional ($79) and Organization ($119, 3-user minimum), all billed annually, with 30,000 to 72,000 credits a year. A person with a mobile number uses up to 9 credits: 1 for the email and up to 8 more for the mobile. Unused credits expire each cycle. Apollo's live pricing page now names the paid tiers Basic, Professional and Custom, so confirm the current price there before you buy.`}
      offerLine="If what you need is decision-makers to call for one campaign rather than a platform for the year, there is another way to buy. VitalHawks builds custom lists around the direct mobile numbers of decision-makers, with verified work emails alongside, for teams selling into the US, UK and UAE. Every mobile and email is human-verified, every list carries a 100% accuracy guarantee with wrong mobiles replaced free, and the price is ₹36 (about $0.40) per lead for international contacts and ₹29 for India contacts."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "Apollo looked cheap at $49 a month. Then your reps started revealing mobile numbers, and the credits ran out halfway through the month. How many decision-makers can you actually call on the plan you are paying for?",
            "That is worth working out before you upgrade. Here is what Apollo itself publishes about plans and credits, and how to turn it into a cost per mobile number.",
          ],
        },
        {
          h2: "What Apollo says about its plans and credits",
          paras: [
            `Everything in this section comes from Apollo's own pages, checked on ${CHECKED}. We have not used third-party price estimates.`,
          ],
          list: [
            { title: "Free:", text: "$0, 900 credits a year (75 a month). Free plans can connect Gmail accounts only." },
            { title: "Basic:", text: "$49 per user per month, billed annually, 30,000 credits a year." },
            { title: "Professional:", text: "$79 per user per month, billed annually, 48,000 credits a year." },
            { title: "Organization:", text: "$119 per user per month, minimum 3 users, billed annually, 72,000 credits a year." },
            { title: "Plan names now:", text: "on 17 December 2026 Apollo's live pricing page listed Free, Basic, Professional and Custom. Check it for today's prices." },
            { title: "Email:", text: "1 credit covers a person's demographic and email data." },
            { title: "Mobile:", text: "up to 8 more credits when a mobile number is returned, so 1 to 9 credits per person." },
            { title: "Phone waterfall:", text: "typically 8 to 25 credits per record, and can go above 45." },
            { title: "Rollover:", text: "unused credits expire at the end of each billing cycle. Add-on credits are charged straight away and renew every cycle until removed." },
          ],
          links: [
            { name: "Apollo: How many credits do I have left?", path: SOURCE_CREDITS, note: `checked ${CHECKED}` },
            { name: "Apollo: What does Apollo's pricing include?", path: SOURCE_PLANS, note: `checked ${CHECKED}` },
            { name: "Apollo API pricing and credits", path: SOURCE_API, note: `checked ${CHECKED}` },
          ],
        },
        {
          h2: "What a mobile number really costs on Apollo",
          paras: [
            "Apollo prices in credits, so the useful number is people with mobiles per year, not dollars per month. Using Apollo's own figures, and assuming every person you reveal comes back with a mobile:",
          ],
          table: {
            head: ["Plan (Apollo, Sept 2026)", "Price per user per year", "Credits per year", "People with a mobile, at up to 9 credits each"],
            rows: [
              ["Free", "$0", "900", "about 100"],
              ["Basic", "$588", "30,000", "about 3,300"],
              ["Professional", "$948", "48,000", "about 5,300"],
              ["Organization (3-user minimum)", "$1,428", "72,000", "about 8,000"],
            ],
          },
        },
        {
          h2: "Before you count on those numbers",
          paras: [
            "On paper, Apollo Basic gives one user more mobile reveals for the money than a per-lead list. Whether that holds for you depends on three things Apollo's price does not tell you.",
          ],
          steps: [
            { title: "How many records in your segment have a mobile?", text: "A credit only buys what is in the database. Run your exact roles, industry and country on the free plan and count the people that come back with a mobile, not just a phone field." },
            { title: "How many of those mobiles reach the right person?", text: "Call 20 of them. Note how many ring the named decision-maker, how many are switchboards, and how many are wrong or dead. That rate is your real cost per usable mobile." },
            { title: "Who does the work?", text: "With Apollo your reps search, filter, reveal and check. Add their hours to the plan price." },
            { title: "Will you use the credits every month?", text: "Unused credits expire each cycle. A one-off campaign on an annual plan can leave months of credits unused." },
          ],
        },
        {
          h2: "Apollo plan vs a per-lead list",
          table: {
            head: ["", "Apollo (per its own pages)", "VitalHawks custom list"],
            rows: [
              ["What you buy", "A platform: database, sequences, integrations", "A finished list built to your brief"],
              ["Price", "From $49 per user per month, billed annually (Basic)", "₹36 (about $0.40) per lead international, ₹29 India; from 1,000 leads"],
              ["How you pay", "Credits per user, pooled across the team", "Per lead, one order at a time"],
              ["Mobile numbers", "Up to 8 extra credits each, when the database has one", "Built around direct mobile numbers, each checked by hand"],
              ["Who builds the list", "Your team, inside the platform", "Our research team, from your brief"],
              ["Unused allowance", "Credits expire at the end of each cycle", "Nothing to expire: you pay for the leads you order"],
              ["Try first", "Free plan, 900 credits a year", "10 free verified leads to your brief"],
            ],
          },
          paras: [
            "To compare fairly: a 1,000-lead order of international contacts with VitalHawks is about $400 (₹36 a lead), a one-off cost rather than a yearly seat. The difference is also what you get for it. One is credits your team spends to find and check contacts; the other is 1,000 contacts already found, each with a direct mobile number that has been human-verified.",
          ],
        },
        {
          h2: "When Apollo is worth it, and when a list fits better",
          list: [
            { title: "Apollo fits when", text: "your reps prospect every day, you want sequences and CRM sync in one tool, and the database has good mobile coverage for your segment." },
            { title: "A list fits when", text: "you need decision-makers to call for one campaign or one new market, mobile coverage in Apollo is thin for your segment, or your reps' time is better spent calling than searching." },
            { title: "Not sure?", text: "Run both tests on the same segment: Apollo's free plan and 10 free leads from us. Count how many mobiles reach the right person." },
          ],
          links: [
            { name: "Apollo.io alternative", path: "/apollo-alternative" },
            { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
            { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
            { name: "Pricing", path: "/Pricing" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to test 10 leads before you buy more credits?"
      related={[
        { name: "Apollo.io alternative", path: "/apollo-alternative" },
        { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
        { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
        { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
      ]}
    />
  );
}
