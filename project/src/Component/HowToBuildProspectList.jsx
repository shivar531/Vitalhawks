import React from "react";
import GuidePage from "./GuidePage";

// Route: /how-to-build-a-prospect-list
// Query targets: "how to build a prospect list", "how to build a B2B lead list",
// "how to build a cold calling list", "build a cold email list".
// Method only. Offers the done-for-you route as an option, not as the only answer.

const faqs = [
  {
    q: "What is a prospect list?",
    a: "A prospect list is a set of people at companies that match your ideal customer, with the details your team needs to reach them: name, job title, company, and contact details such as a direct mobile number and a work email.",
  },
  {
    q: "How do I build a B2B prospect list?",
    a: "Define your ideal customer profile, list the companies that match it, find the decision-makers at each company, get and verify their direct mobile numbers and work emails, then clean the file and load it into your CRM. Verify before you send or call, not after.",
  },
  {
    q: "How long does it take to build a prospect list yourself?",
    a: "It depends on how narrow your target is and how much checking you do. Finding the right person at each company and verifying their mobile and email manually is the slow part, which is why many teams buy a finished list or a database instead.",
  },
  {
    q: "Should I build my own list or buy one?",
    a: "Build it yourself if you have the time and a small, very specific target. Use a database if several reps prospect many markets every day. Buy a custom list if you want a finished, checked file built to your criteria without seats or an annual contract.",
  },
  {
    q: "What fields should a prospect list include?",
    a: "At minimum: first and last name, job title, company name, company website or domain, country, a direct mobile number, a verified work email and a LinkedIn profile URL. Company size and industry help you segment and personalise.",
  },
  {
    q: "How do I verify a prospect list?",
    a: "Run the emails through an email verifier, spot-check people on LinkedIn to confirm they are still in role, and call a few mobile numbers yourself. Drop or replace anything that fails before the list goes live.",
  },
  {
    q: "Can VitalHawks build the list for me?",
    a: "Yes. VitalHawks builds custom lists around direct mobile numbers of decision-makers, with verified work emails, to your roles, industry and country. It costs ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, and you can test 10 free leads first.",
  },
];

export default function HowToBuildProspectList() {
  return (
    <GuidePage
      path="/how-to-build-a-prospect-list"
      eyebrow="How-to guide"
      h1="How to build a B2B prospect list"
      h1Accent="that reaches real decision-makers"
      shortAnswer="Define exactly who you sell to, list the companies that match, find the decision-maker at each one, get their direct mobile number and work email, and verify both before anyone calls or sends. Most lists fail at the last step: unchecked data burns your reps' time and your email domain."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "Your best rep spends Monday building a list, Tuesday cleaning it, and starts calling on Wednesday. By Friday, half the numbers turned out to be wrong. How much selling time did that list cost?",
            "It seems like list-building is the work nobody budgets for. Here is how to do it well yourself, and how to tell when it is worth handing off.",
          ],
        },
        {
          h2: "Step by step",
          paras: ["If your search already lives in LinkedIn, you can skip some of these steps and [turn your Sales Navigator filters into a list with mobile numbers](/sales-navigator-email-list)."],
          steps: [
            { title: "Write your ideal customer profile.", text: "Industry, company size, country, and the job titles that sign off on what you sell. The narrower it is, the better the list." },
            { title: "List the companies that fit.", text: "Use directories, LinkedIn company search, industry associations, event exhibitor lists and your own closed-won customers as a pattern." },
            { title: "Find the right person at each company.", text: "Usually one to three titles per account, for example the CFO and the financial controller. Check they are still in the role." },
            { title: "Get their direct mobile number and work email.", text: "A direct mobile number reaches the person, wherever they are working. A work email lets you follow up in writing." },
            { title: "Verify everything before it goes live.", text: "Run emails through a verifier, call a sample of mobiles, and spot-check names on LinkedIn. Fix or drop what fails." },
            { title: "Clean and load it.", text: "One row per person, consistent job titles, no duplicates, and a source and date column so you know how fresh each row is." },
            { title: "Refresh it.", text: "People change jobs, so contact data decays. Re-check older rows before each new campaign." },
          ],
        },
        {
          h2: "The fields every row should have",
          table: {
            head: ["Field", "Why it matters"],
            rows: [
              ["Name and job title", "So you reach the person who decides, not someone near them"],
              ["Company and website", "For research, personalisation and CRM matching"],
              ["Country", "Sets calling hours and the rules you follow"],
              ["Direct mobile number", "The number the person actually answers"],
              ["Verified work email", "For written follow-up without bounces"],
              ["LinkedIn profile URL", "To confirm the person is still in role"],
              ["Company size and industry", "To segment and personalise your message"],
            ],
          },
        },
        {
          h2: "Three ways to get it done",
          paras: ["Some teams also fill missing numbers with an enrichment tool. Before you try that, see [waterfall enrichment vs a list our team verifies](/waterfall-enrichment-vs-hand-verified)."],
          table: {
            head: ["", "Custom list (done for you)", "Build it yourself", "Database subscription"],
            rows: [
              ["Who does the work", "Built for you to your brief", "You or your reps", "Your reps search and export"],
              ["How you pay", "Per lead", "Your team's time", "Seats or credits, often yearly"],
              ["Who checks the data", "Verified by our team before delivery", "You", "You, usually with a verifier"],
              ["Best for", "Small teams and new-market tests", "Tiny, very specific targets", "Large teams in many markets"],
            ],
          },
          links: [
            { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
            { name: "Done-for-you lead lists", path: "/done-for-you-lead-lists" },
            { name: "Buy a custom B2B lead list", path: "/buy-b2b-lead-list" },
          ],
        },
        {
          h2: "Mistakes that waste a good list",
          list: [
            "Buying a big generic list and filtering later, so most rows never fit.",
            "Trusting a 'verified' label without testing a sample yourself.",
            "Counting phone numbers without checking who they belong to.",
            "Sending to unchecked emails and hurting your domain's reputation.",
            "Never re-checking the list, so it slowly goes stale.",
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to skip the building and test 10 leads first?"
      related={[
        { name: "Business contact vs landline number", path: "/direct-dial-vs-mobile" },
        { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
        { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
        { name: "B2B contact lists by role", path: "/b2b-contact-lists-by-role" },
      ]}
    />
  );
}
