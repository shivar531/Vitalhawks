import React from "react";
import GuidePage from "./GuidePage";

// Route: /waterfall-enrichment-vs-hand-verified
// Query targets: "waterfall enrichment", "what is waterfall enrichment",
// "waterfall enrichment mobile numbers", "waterfall enrichment vs manual verification".
// Explains the method fairly. No figures about any named tool.

const faqs = [
  {
    q: "What is waterfall enrichment?",
    a: "Waterfall enrichment means asking several data providers for the same contact, one after another. If the first provider has no email or phone number, the tool asks the second, then the third, until one returns a result. It raises how many contacts get a number or email filled in.",
  },
  {
    q: "Does waterfall enrichment make data more accurate?",
    a: "It mainly makes data more complete: more rows get a value. Whether that value is right depends on the provider that answered and on any checks run afterwards. A filled-in field is not the same as a verified one.",
  },
  {
    q: "What does team-verified mean?",
    a: "Our team verifies each contact before delivery: that the decision-maker is still in the role, and that the mobile number and work email belong to them. It is slower than an automated lookup and focuses on whether each row is right.",
  },
  {
    q: "Which is better for mobile numbers?",
    a: "If you call from the list, what matters is how many numbers reach the right person. Automated lookups are fast and cheap per row; checking by our team is slower but aimed at getting each mobile right. Test a sample of either by calling it yourself.",
  },
  {
    q: "Can I use both?",
    a: "Yes. Some teams use waterfall enrichment to fill gaps in their CRM and buy a verified list when they open a new market or need a clean batch for a calling campaign.",
  },
  {
    q: "How does VitalHawks verify its data?",
    a: "Every direct mobile number and work email is verified by our team before delivery, every list carries a 100% accuracy guarantee, and every wrong number is replaced free within 48 hours on paid plans. You can test 10 free leads first.",
  },
];

export default function WaterfallVsHandVerified() {
  return (
    <GuidePage
      path="/waterfall-enrichment-vs-hand-verified"
      eyebrow="Data quality explained"
      h1="Waterfall enrichment vs team-verified data:"
      h1Accent="what each one gets you"
      shortAnswer="Waterfall enrichment asks several data providers in a row until one returns a phone number or email, so it fills in more of your rows. With team verification, our team checks that each decision-maker, mobile number and email is right. One is built for coverage, the other for correctness, so test a sample of either by calling and emailing it before you scale."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "You ran a waterfall tool, the fill rate looked great, and then the first round of calls hit wrong people and dead numbers. Was the problem how many rows got filled, or whether anyone checked them?",
            "It sounds like coverage and accuracy got treated as the same thing. They aren't, and the difference shows up on the first call.",
          ],
        },
        {
          h2: "How waterfall enrichment works",
          steps: [
            { title: "You send a list of people or companies.", text: "Usually names and company domains from your CRM or a search." },
            { title: "The tool asks provider one.", text: "If it returns an email or phone number, that value is kept." },
            { title: "Empty rows go to provider two, then three.", text: "And so on, until a value is found or the providers run out." },
            { title: "Optional checks run at the end.", text: "Many tools run an email check; phone numbers are harder to check automatically." },
          ],
          paras: [
            "The result is a fuller file. The open question is how many of those filled-in numbers ring the right person today.",
          ],
        },
        {
          h2: "Side by side",
          table: {
            head: ["", "Verified list", "Waterfall enrichment"],
            rows: [
              ["Main goal", "Get each row right", "Fill in as many rows as possible"],
              ["Who checks", "Our team, before delivery", "Automated, if at all"],
              ["Speed", "Slower, built to your brief", "Fast, runs in minutes"],
              ["You supply", "Just your target: roles, industry, country", "Your own list of people"],
              ["How you pay", "Per lead delivered", "Usually credits per lookup"],
              ["Best for", "Calling campaigns and new markets", "Filling gaps in an existing CRM"],
            ],
          },
        },
        {
          h2: "How to compare them fairly",
          list: [
            "Use the same target for both: same roles, industry and country.",
            "Call 20 mobile numbers from each and count who reaches the named person.",
            "Run the emails through the same verifier.",
            "Divide what you paid by the contacts that passed, not by the rows you got.",
          ],
          links: [
            { name: "Business contact vs landline number", path: "/direct-dial-vs-mobile" },
            { name: "What our 100% accuracy guarantee means", path: "/verified-email-accuracy" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to test both on the same 10 people?"
      related={[
        { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
        { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
        { name: "How to build a prospect list", path: "/how-to-build-a-prospect-list" },
        { name: "Pricing", path: "/Pricing" },
      ]}
    />
  );
}
