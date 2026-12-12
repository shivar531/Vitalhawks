import React from "react";
import GuidePage from "./GuidePage";

// Route: /lead-lists-for-agencies
// Query targets: "lead lists for agencies", "B2B data for lead generation agency",
// "cold email agency data provider", "done for you lead list for agencies".
// No white-label or agency volume terms are claimed (not confirmed).

const faqs = [
  {
    q: "Can an agency buy a separate list for each client?",
    a: "Yes. Send the target for each client (roles, industry, company size and country) and you get a separate file for each one, each built around direct mobile numbers with verified work emails alongside.",
  },
  {
    q: "Do we need seats for every person on our team?",
    a: "No. You pay per lead delivered, $1.25 per lead on the 3,000-lead plan. There are no seats or credits to share across your team.",
  },
  {
    q: "Which markets do you cover?",
    a: "Decision-makers in the US, the UK and the UAE.",
  },
  {
    q: "Can we test the data on one client first?",
    a: "Yes. Pick one client's target and ask for 10 free verified leads built to it. Run them through your own checks before you pitch or launch.",
  },
  {
    q: "What happens if a mobile number is wrong?",
    a: "On paid plans, wrong mobile numbers are replaced free. Accuracy is 95% at delivery.",
  },
  {
    q: "Do you also run outreach or book meetings?",
    a: "Lists are the core service. VitalHawks also runs B2B lead generation and appointment setting as a separate service, described on the lead generation page.",
  },
];

export default function LeadListsForAgencies() {
  return (
    <GuidePage
      path="/lead-lists-for-agencies"
      eyebrow="For agencies"
      h1="Lead lists for agencies,"
      h1Accent="built per client, paid per lead"
      shortAnswer="If you run outbound for clients, you need a clean list for each client's target, not more seats in a shared database. VitalHawks builds a separate list for each client brief, with direct mobile numbers and verified work emails for decision-makers in the US, UK and UAE, at $1.25 per lead on the 3,000-lead plan. Test it on one client first with 10 free leads."
      sections={[
        {
          h2: "Why per-client lists beat shared seats",
          list: [
            { title: "Each client has a different target.", text: "A list built to that brief means fewer wasted rows than one big export filtered later." },
            { title: "Seats scale with your headcount, not your clients.", text: "Per-lead pricing scales with the work you actually sell." },
            { title: "Checking eats margin.", text: "If your team verifies every export by hand, that time comes out of the retainer. A list checked before delivery gives it back." },
            { title: "Bounces and wrong numbers hit your reputation.", text: "Your client sees the results, not where the data came from." },
          ],
        },
        {
          h2: "How it works with an agency",
          steps: [
            { title: "Send the client's target.", text: "Roles, industry, company size and country. One brief per client." },
            { title: "We build and check the list.", text: "Each decision-maker comes with a direct mobile number and a work email, checked by hand." },
            { title: "You get one file per client.", text: "Excel or CSV, ready to load into your outreach tool or CRM." },
            { title: "Flag any wrong mobiles.", text: "On paid plans they are replaced free." },
          ],
        },
        {
          h2: "Seat-based tool vs bulk list vs custom list",
          table: {
            head: ["", "Seat-based database", "Bulk prebuilt list", "Custom list (VitalHawks)"],
            rows: [
              ["Built to each client's target", "Your team filters it", "No, one list for everyone", "Yes"],
              ["Who checks the data", "Your team", "Usually nobody", "Checked by hand before delivery"],
              ["How you pay", "Per seat or credit", "Per file", "Per lead"],
              ["Mobile numbers", "Often limited by credits", "Rarely checked", "Built around direct mobiles"],
              ["Test first", "Trial, if offered", "Rarely", "10 free leads to your brief"],
            ],
          },
        },
        {
          h2: "Related services",
          links: [
            { name: "Done-for-you lead lists", path: "/done-for-you-lead-lists" },
            { name: "Lead generation & appointment setting", path: "/lead-generation" },
            { name: "Pricing", path: "/Pricing" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Test it on one client first."
      ctaText="Pick one client's target. We build 10 verified leads to it for free, each with a direct mobile number and a work email. Check them before you launch."
      related={[
        { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
        { name: "How to build a prospect list", path: "/how-to-build-a-prospect-list" },
        { name: "B2B contact lists by role", path: "/b2b-contact-lists-by-role" },
        { name: "Buy a custom B2B lead list", path: "/buy-b2b-lead-list" },
      ]}
    />
  );
}
