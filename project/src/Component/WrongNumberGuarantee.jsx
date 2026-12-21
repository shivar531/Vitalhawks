import React from "react";
import GuidePage from "./GuidePage";

// Route: /wrong-number-guarantee-compared
// Query targets: "B2B data provider wrong number refund", "phone number
// accuracy guarantee", "what happens if a B2B mobile number is wrong".
// Rival facts come only from each vendor's own policy or help page (linked on
// the page), read on 21 December 2026. Vendors whose own pages do not state a
// rule are left out, or shown as "not stated". VitalHawks facts match
// Pricing.jsx (flag, send back, replaced within 48 hours) and GuidePage.jsx.

const SOURCES = {
  lusha: "https://docs.lusha.com/user-guide/billing-and-payments/reporting-on-incorrect-data",
  seamlessPolicy: "https://www.seamless.ai/policies/credit-back-protection-program",
  seamlessHelp: "https://seamless.ai/customers/education/articles/credit-back-protection",
  leadiq: "https://leadiqhelp.zendesk.com/hc/en-us/articles/360019095013-Using-Data-Police-to-Report-Bad-Data",
  aleads: "https://support.a-leads.co/articles/credit-refunds-bad-duplicate-data/",
  apollo: "https://knowledge.apollo.io/hc/en-us/articles/5973769310093-Flag-Inaccurate-Contact-or-Account-Data",
};

const faqs = [
  {
    q: "Do B2B data providers refund wrong phone numbers?",
    a: "Some do, some review each case, and some exclude phone numbers. On their own pages, read on 21 December 2026, LeadIQ says phone credits may be refunded if it confirms your report, Lusha says it does not refund automatically and reviews requests case by case, and Seamless.AI says its credit-back program does not apply to phone numbers.",
  },
  {
    q: "What does a 95% accuracy guarantee cover?",
    a: "It depends on the provider, so ask what is being measured. It can mean emails that don't bounce, a person who still works at the company, or a phone number that reaches that person. Ask whether phone numbers are included, when accuracy is measured, and what you get back when a record fails.",
  },
  {
    q: "What does VitalHawks do if a mobile number is wrong?",
    a: "On paid plans, any wrong mobile number is replaced free. Flag the wrong numbers and send them back, and we check and replace them within 48 hours. The free replacement applies to mobile numbers.",
  },
  {
    q: "Is a credit refund the same as a replacement?",
    a: "No. A credit refund gives you back what you spent on the record, so you can look up someone else. A replacement gives you a number to call in place of the wrong one. If you need to reach a set list of people, ask for a replacement.",
  },
  {
    q: "Does an unanswered call count as a wrong number?",
    a: "Usually not. A number can be right and still ring out. Seamless.AI, for example, lists valid numbers that don't connect as not eligible. Before you report a number, note what happened: disconnected, a different person answered, or no answer.",
  },
  {
    q: "How do I prove a number is wrong?",
    a: "Keep a short call log: the number, the date, and the result, such as disconnected, wrong person, or left the company. Report it soon after you receive the data, because people change jobs and an old record is harder to judge.",
  },
  {
    q: "Can I test numbers before I pay?",
    a: "With VitalHawks, yes. Tell us who you sell to and we build 10 verified leads free, each with a direct mobile number and a work email. Dial them, then decide.",
  },
];

export default function WrongNumberGuarantee() {
  return (
    <GuidePage
      path="/wrong-number-guarantee-compared"
      eyebrow="Data guarantees compared"
      h1="What happens when a mobile number you paid for"
      h1Accent="turns out to be wrong?"
      shortAnswer="It depends on the provider, and many accuracy guarantees don't treat phone numbers the same way as emails. Some providers refund the credit after checking your report, some decide case by case, and some leave phone numbers out. Before you buy, ask for the wrong-number rule in writing, separate from the email bounce rule."
      offerLine="At VitalHawks, every lead is built around a direct mobile number, checked by hand, with a verified work email alongside. On paid plans, wrong mobile numbers are replaced free within 48 hours of you sending them back. Leads cost $1.25 each on the 3,000-lead plan."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "Your rep dials a number marked \"verified\". A stranger answers. The credit is spent, the call is wasted, and the person you wanted is no closer. Who pays for that one?",
            "The page that sold you the data probably said 95% or more. It sounds like that should settle it. But 95% of what: emails that don't bounce, or phones that reach the right person?",
          ],
        },
        {
          h2: "What each provider says about wrong numbers",
          paras: [
            "These come from each provider's own policy or help pages, not from reviews or rivals.",
          ],
          table: {
            head: ["Provider", "Wrong phone number", "Bad email", "What you do"],
            rows: [
              [
                "Lusha",
                "Not refunded automatically; requests are reviewed case by case",
                "Same rule as phones",
                "Report it, then ask support with the contact, the wrong detail and the reveal date",
              ],
              [
                "Seamless.AI",
                "The credit-back program does not apply to phone numbers. A phone credit comes back if no contact phone is found",
                "Email credits can come back when the receiving server confirms the address is invalid; soft bounces and role addresses are excluded",
                "See the policy for how credits are returned",
              ],
              [
                "LeadIQ",
                "Credits may be refunded if LeadIQ confirms your report",
                "Can be reported as bounced; a refund is not stated on that page",
                "Flag the number as inaccurate in the product",
              ],
              [
                "A-Leads",
                "Credits return automatically if the number fails its carrier or activity check. A working number for the wrong person is not covered on that page",
                "Credits return automatically if the email fails its checks",
                "Nothing; the check runs when you unlock the lead",
              ],
              [
                "Apollo",
                "You can flag it. The help page does not say whether credits come back",
                "Same as phones",
                "Flag the field on a saved contact and send the correction",
              ],
              [
                "VitalHawks",
                "Replaced free on paid plans",
                "Checked by hand before delivery; the free replacement applies to mobile numbers",
                "Flag the wrong numbers and send them back; replaced within 48 hours",
              ],
            ],
          },
        },
        {
          h2: "Where these facts come from",
          paras: [
            "We read these pages on 21 December 2026. The Seamless.AI policy is dated 27 October 2026. This is not a full list of providers: we left out those whose own help pages did not state a rule we could read. Policies change and your contract may say something different, so check the source before you buy.",
          ],
          links: [
            { name: "Lusha: reporting incorrect data", path: SOURCES.lusha },
            { name: "Seamless.AI: credit-back policy", path: SOURCES.seamlessPolicy },
            { name: "Seamless.AI: credit-back help page", path: SOURCES.seamlessHelp },
            { name: "LeadIQ: reporting bad data", path: SOURCES.leadiq },
            { name: "A-Leads: credit refunds", path: SOURCES.aleads },
            { name: "Apollo: flag inaccurate data", path: SOURCES.apollo },
          ],
        },
        {
          h2: "What counts as a wrong number?",
          paras: ["This is where most disagreements start. Agree on it before you pay."],
          table: {
            head: ["What happened on the call", "Is the number wrong?", "What to ask the provider"],
            rows: [
              ["The line is disconnected", "Yes", "Is this covered, and for how long after delivery?"],
              ["A different person answers", "Yes, even though the line works", "Do you cover working numbers that belong to someone else?"],
              ["It reaches a switchboard", "Yes, if you paid for a direct mobile", "Is each number labelled mobile, desk line or main line?"],
              ["The person has left the company", "The number may be right but the lead is not", "Do you replace the contact or only the number?"],
              ["It rings out or goes to voicemail", "Not on its own", "How many attempts before I can report it?"],
            ],
          },
        },
        {
          h2: "Five questions to ask before you buy",
          steps: [
            { title: "Does your accuracy guarantee cover phone numbers?", text: "Ask for the phone rule on its own. An email bounce rule does not help a calling team." },
            { title: "Do I get a refund, a credit or a new number?", text: "A credit lets you look up someone else. A replacement keeps your target list whole." },
            { title: "Who decides that a number is wrong?", text: "An automatic check, your call log, or a support agent case by case?" },
            { title: "How long do I have to report it?", text: "If the page gives no time limit, ask for one in writing." },
            { title: "Can I dial a sample first?", text: "Ten calls in your own market tell you more than any percentage on a website." },
          ],
        },
        {
          h2: "Credit refund or replacement: which suits you?",
          paras: [
            "If your reps look up contacts all day, a credit refund is fine. They move on to the next person, and a self-serve tool fits that way of working.",
            "If you are calling a defined list of buyers, a returned credit still leaves a gap where the decision-maker should be. That is the case for a custom list with replacements.",
          ],
          links: [
            { name: "What 95% verified accuracy means", path: "/verified-email-accuracy" },
            { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
            { name: "Pricing and replacement policy", path: "/Pricing" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to dial 10 numbers before you trust any guarantee?"
      ctaText="Tell us who you sell to. We build 10 verified leads to that brief for free, each with a direct mobile number and a work email. Call them, count the wrong ones, then decide."
      related={[
        { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
        { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
        { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
        { name: "Lusha alternative", path: "/lusha-alternative" },
        { name: "Seamless.AI alternative", path: "/seamless-ai-alternative" },
      ]}
    />
  );
}
