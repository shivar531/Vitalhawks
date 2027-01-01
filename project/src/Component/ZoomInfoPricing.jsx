import React from "react";
import GuidePage from "./GuidePage";

// Route: /zoominfo-pricing
// Query targets: "ZoomInfo pricing", "how much does ZoomInfo cost",
// "ZoomInfo cost per year", "ZoomInfo pricing for small teams".
// ZoomInfo facts come ONLY from ZoomInfo's own pages, checked 17 Dec 2026:
//   https://www.zoominfo.com/faqs/pricing
//   https://pipeline.zoominfo.com/sales/how-much-does-zoominfo-cost
// Do not add third-party dollar estimates. Re-check both pages before editing figures.

const SOURCE_FAQ = "https://www.zoominfo.com/faqs/pricing";
const SOURCE_BLOG = "https://pipeline.zoominfo.com/sales/how-much-does-zoominfo-cost";
const CHECKED = "17 December 2026";

const faqs = [
  {
    q: "How much does ZoomInfo cost?",
    a: `ZoomInfo's own pricing FAQ (checked ${CHECKED}) says Teams packages start at $3K per year and that packages are sized to your team, so there is no single monthly price. Your actual price comes from a quote that depends on the data you add and the work ZoomInfo does for you.`,
  },
  {
    q: "Does ZoomInfo have a monthly price?",
    a: "ZoomInfo says there is no single monthly price because packages are sized to each team. The starting figure it publishes is per year. Ask the sales team how the contract is billed and how renewal works before you sign.",
  },
  {
    q: "Is ZoomInfo priced per user or per seat?",
    a: "Under its current GTM One packaging, ZoomInfo says users are unlimited, so seats are not what you buy. You pay for credits: ZoomInfo credits for the contacts and companies you add, and Workflow credits for work it does for you, such as drafting emails or researching accounts. Admins can set credit limits per user. Existing customers stay on their current contract unless they choose to move.",
  },
  {
    q: "How do ZoomInfo credits work?",
    a: "According to ZoomInfo, you pay for a contact or company once, then can view, update and sync that record free for 12 months. You can choose a credit package, where you commit to a number of credits, or an unmetered package. Ask how many credits a record with a mobile number uses and what happens to records after the 12 months.",
  },
  {
    q: "Is there a free version or free trial of ZoomInfo?",
    a: "ZoomInfo offers a free trial of GTM One so you can see it on your own accounts, and says builders can start free on GTM.ai with consumption credits based on usage. Check the trial terms on ZoomInfo's site, as they can change.",
  },
  {
    q: "Is ZoomInfo worth it for a small team?",
    a: "It depends on what you will use. If your team will work the platform every day, with signals, workflows and CRM sync, a package can make sense. If you mainly need accurate contacts for one campaign or one market, compare the annual cost with buying a finished list for that campaign.",
  },
  {
    q: "How does VitalHawks pricing compare with ZoomInfo?",
    a: "They are different products. ZoomInfo is a platform you use all year. VitalHawks builds one finished list to your brief, built around direct mobile numbers of decision-makers with verified work emails, checked by hand. It costs $1.25 per lead on the 3,000-lead plan, with no seats, credits or annual contract, and you keep the file.",
  },
  {
    q: "Can I test VitalHawks before paying?",
    a: "Yes. Ask for 10 free verified leads built to your target roles, industry and country. Call the mobiles, check the emails, and compare them with what a ZoomInfo trial gives you for the same segment.",
  },
];

export default function ZoomInfoPricing() {
  return (
    <GuidePage
      path="/zoominfo-pricing"
      eyebrow="Pricing explained"
      h1="How much does ZoomInfo cost?"
      h1Accent="What ZoomInfo says, and what to ask"
      shortAnswer={`ZoomInfo's own pricing FAQ (checked ${CHECKED}) says Teams packages start at $3K per year, with no single monthly price: each package is sized to your team. You buy credits (or an unmetered package) rather than seats, and users are unlimited. Your real price is a quote from ZoomInfo's sales team, so ask for the total per year and the cost per usable contact before you sign.`}
      offerLine="If what you need is contacts for one campaign rather than a platform for the year, there is another way to buy. VitalHawks builds custom lists around the direct mobile numbers of decision-makers, with verified work emails alongside, for teams selling into the US, UK and UAE. Every mobile and email is checked by hand, accuracy is 95% at delivery, and the price is $1.25 per lead on the 3,000-lead plan."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "You need a few thousand decision-makers to call this quarter. You open ZoomInfo's pricing page hoping for a number, and find a demo button. How much is this going to cost you?",
            "That is a fair question to ask before the first call with sales, not after. Here is what ZoomInfo itself publishes, and what it leaves to the quote.",
          ],
        },
        {
          h2: "What ZoomInfo says about its pricing",
          paras: [
            `Everything in this section comes from ZoomInfo's own pages, checked on ${CHECKED}. We have not used third-party price estimates, because ZoomInfo quotes each package individually.`,
          ],
          list: [
            { title: "Starting price:", text: "Teams packages start at $3K per year." },
            { title: "No single monthly price:", text: "packages are sized to your team." },
            { title: "Credits, not seats:", text: "GTM One has unlimited users. ZoomInfo credits pay for the contacts and companies you add; Workflow credits pay for work done for you, such as drafting emails, researching accounts or running agents." },
            { title: "Two ways to buy:", text: "a credit package, where you commit to credits, or an unmetered package." },
            { title: "Records:", text: "you pay for a contact or company once, then view, update and sync it free for 12 months." },
            { title: "Free options:", text: "a free trial on your own accounts, and builders can start free on GTM.ai with consumption credits." },
            { title: "Existing customers:", text: "stay on their current contract and products unless they choose to move to GTM One." },
          ],
          links: [
            { name: "ZoomInfo pricing FAQ", path: SOURCE_FAQ, note: `checked ${CHECKED}` },
            { name: "ZoomInfo: How much does ZoomInfo cost?", path: SOURCE_BLOG, note: `checked ${CHECKED}` },
          ],
        },
        {
          h2: "Questions to ask the ZoomInfo sales team",
          paras: [
            "The starting price tells you the floor. These questions tell you what you will actually pay and what you will actually get.",
          ],
          steps: [
            { title: "What is the total per year for my team?", text: "Including any Workflow credits and add-ons you will need, not only the data." },
            { title: "How many credits does one contact with a mobile number use?", text: "Then work out how many of your target decision-makers the package really covers." },
            { title: "How many mobiles exist for my segment?", text: "Ask them to run your exact roles, industry and country in the trial and count the records that have a mobile, not just a phone field." },
            { title: "What happens after 12 months?", text: "Records can be viewed and synced free for 12 months. Ask what it costs to keep using them after that." },
            { title: "How does renewal work?", text: "Ask about contract length, notice period and whether the price can change at renewal." },
            { title: "What is the cost per usable contact?", text: "Divide the yearly total by the contacts your team will actually call. That is the number to compare with any other option." },
          ],
        },
        {
          h2: "ZoomInfo package vs a per-lead list",
          table: {
            head: ["", "ZoomInfo (per its pricing FAQ)", "VitalHawks custom list"],
            rows: [
              ["What you buy", "A platform: data, signals, workflows and integrations", "A finished list built to your brief"],
              ["Published starting price", "Teams packages from $3K per year", "$1.25 per lead on the 3,000-lead plan"],
              ["How you pay", "Credit package or unmetered package, sized to your team", "Per lead, one order at a time"],
              ["Users", "Unlimited users", "No seats or logins: you get the file"],
              ["Who builds the list", "Your team, inside the platform", "Our research team, from your brief"],
              ["Phone data", "Ask how many records in your segment include a mobile", "Built around direct mobile numbers, each checked by hand"],
              ["After you buy", "View, update and sync each record free for 12 months", "You keep the file"],
              ["Try first", "Free trial on your own accounts", "10 free verified leads to your brief"],
            ],
          },
          paras: [
            "To keep this honest: a 3,000-lead order with VitalHawks is $3,750, which is more than ZoomInfo's published starting price. The difference is what you get for it. One is a year of platform access that your team uses to find contacts; the other is 3,000 contacts already found and checked by hand, each with a direct mobile number.",
          ],
        },
        {
          h2: "When ZoomInfo is worth the price, and when a list fits better",
          list: [
            { title: "ZoomInfo fits when", text: "your team will use it every day: buying signals, workflows, CRM sync and research across many markets. A platform pays off when it is used all year." },
            { title: "A list fits when", text: "you need decision-makers for one campaign, one region or one new market, your reps mainly need mobiles to call, and you would rather not commit to a yearly contract to get them." },
            { title: "Not sure?", text: "Run both tests on the same segment: a ZoomInfo trial and 10 free leads from us. Count how many mobiles reach the right person." },
          ],
          links: [
            { name: "ZoomInfo alternative", path: "/zoominfo-alternative" },
            { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
            { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
            { name: "Pricing", path: "/Pricing" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to test 10 leads before you sign a yearly contract?"
      related={[
        { name: "ZoomInfo alternative", path: "/zoominfo-alternative" },
        { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
        { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
        { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
      ]}
    />
  );
}
