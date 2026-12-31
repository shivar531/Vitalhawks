import React from "react";
import GuidePage from "./GuidePage";

// Route: /lead-lists-for-agencies
// Query targets: "lead lists for agencies", "white label lead lists",
// "B2B data for lead generation agency", "cold email agency data provider".
// White-label delivery confirmed by Shiva on 12 Dec 2026.
// Copy follows Shiva's NEPQ / Chris Voss style: problem-first questions,
// labels, no-oriented questions, no hype.

const faqs = [
  {
    q: "Do you offer white-label lead lists for agencies?",
    a: "Yes. Ask for white-label delivery and each file comes without VitalHawks branding, so you can hand it to your client under your agency's name.",
  },
  {
    q: "Can an agency buy a separate list for each client?",
    a: "Yes. Send the target for each client (roles, industry, company size and country) and you get a separate file for each one, each built around direct mobile numbers with verified work emails alongside.",
  },
  {
    q: "Do we need seats for every person on our team?",
    a: "No. You pay per lead delivered: ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, down to ₹24 a lead on bigger packs. There are no seats or credits to share across your team.",
  },
  {
    q: "Which markets do you cover?",
    a: "Decision-makers in India, the US, the UK and the UAE.",
  },
  {
    q: "Can we test the data on one client first?",
    a: "Yes. Pick one client's target and ask for 10 free verified leads built to it. Run them through your own checks before you pitch or launch.",
  },
  {
    q: "What happens if a mobile number is wrong?",
    a: "Every list carries a 100% accuracy guarantee: on paid plans, every wrong number is replaced free within 48 hours.",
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
      h1="White-label lead lists for agencies,"
      h1Accent="built per client, paid per lead"
      shortAnswer="If you run outbound for clients, you need a clean list for each client's target, not more seats in a shared database. VitalHawks builds a separate list for each client brief, with direct mobile numbers and verified work emails for decision-makers in India, the US, UK and UAE, at ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. Ask for white-label delivery and the file carries no VitalHawks branding. Test it on one client first with 10 free leads."
      sections={[
        {
          h2: "Does this sound like your agency?",
          paras: [
            "A new client signs. The campaign has to go live next week. Someone on your team spends three days pulling contacts out of a shared database, then another day checking them, and the first send still bounces more than you would like. Has that happened more than once?",
            "It seems like the list is the part of the retainer nobody gets paid for. Your client judges you on meetings booked, not on how many hours went into the data. What would it change if every client's list arrived built to their target, verified by our team, and ready to load?",
          ],
        },
        {
          h2: "Why per-client lists beat shared seats",
          list: [
            { title: "Each client has a different target.", text: "A list built to that brief means fewer wasted rows than one big export filtered later." },
            { title: "Seats scale with your headcount, not your clients.", text: "Per-lead pricing scales with the work you actually sell." },
            { title: "Checking eats margin.", text: "If your team manually verifies every export, that time comes out of the retainer. A list checked before delivery gives it back." },
            { title: "Bounces and wrong numbers hit your reputation.", text: "Your client sees the results, not where the data came from." },
          ],
        },
        {
          h2: "Can the list go to your client under your name?",
          paras: [
            "Yes. Ask for white-label delivery and each file comes without VitalHawks branding. Your client sees your agency's work, and the relationship stays yours.",
          ],
        },
        {
          h2: "How it works with an agency",
          steps: [
            { title: "Send the client's target.", text: "Roles, industry, company size and country. One brief per client." },
            { title: "We build and check the list.", text: "Each decision-maker comes with a direct mobile number and a work email, verified by our team." },
            { title: "You get one file per client.", text: "Excel or CSV, white-label if you ask, ready to load into your outreach tool or CRM." },
            { title: "Flag any wrong mobiles.", text: "On paid plans they are replaced free." },
          ],
        },
        {
          h2: "Seat-based tool vs bulk list vs custom list",
          table: {
            head: ["", "Custom list (VitalHawks)", "Seat-based database", "Bulk prebuilt list"],
            rows: [
              ["Built to each client's target", "Yes", "Your team filters it", "No, one list for everyone"],
              ["Who checks the data", "Verified by our team before delivery", "Your team", "Usually nobody"],
              ["How you pay", "Per lead", "Per seat or credit", "Per file"],
              ["Mobile numbers", "Built around direct mobiles", "Often limited by credits", "Rarely checked"],
              ["White-label delivery", "Yes, on request", "No", "Rarely"],
              ["Test first", "10 free leads to your brief", "Trial, if offered", "Rarely"],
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
      ctaHeading="Would it be a bad idea to test it on one client first?"
      ctaText="Pick one client's target. We build 10 verified leads to it for free, each with a direct mobile number and a work email. Check them before you launch, and decide from there."
      related={[
        { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
        { name: "How to build a prospect list", path: "/how-to-build-a-prospect-list" },
        { name: "B2B contact lists by role", path: "/b2b-contact-lists-by-role" },
        { name: "Buy a custom B2B lead list", path: "/buy-b2b-lead-list" },
      ]}
    />
  );
}
