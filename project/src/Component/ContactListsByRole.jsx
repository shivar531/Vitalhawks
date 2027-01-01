import React from "react";
import GuidePage from "./GuidePage";

// Route: /b2b-contact-lists-by-role (hub)
// Query targets: "CFO email list", "C-level contact list", "decision maker
// contact list by job title", "role based email lists".
// Hub linking the existing role pages. Only pages that exist are linked.

const faqs = [
  {
    q: "Can I buy a contact list for one job title?",
    a: "Yes. Every VitalHawks list is built to your brief, so it can be one title (for example CFOs) or a set of titles across one or more industries and countries.",
  },
  {
    q: "What does each contact include?",
    a: "The decision-maker's direct mobile number and a verified work email, with their name, job title and company, verified by our team before delivery.",
  },
  {
    q: "Which countries can I target?",
    a: "Decision-makers in India, the US, the UK and the UAE.",
  },
  {
    q: "Can I mix roles and industries in one list?",
    a: "Yes. For example CFOs and financial controllers at US SaaS companies, or HR directors at UK manufacturers. Tell us the combination and we build to it.",
  },
  {
    q: "How much does a role-based list cost?",
    a: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, whatever the role, down to ₹24 a lead on bigger packs. You can test 10 free leads first.",
  },
  {
    q: "My role is not listed here. Can you still build it?",
    a: "Yes. The pages below cover the roles buyers ask for most, but lists are custom. Ask for a free 10-lead sample with the titles you need.",
  },
];

const roles = [
  { name: "CEOs and founders", path: "/ceo-database", note: "final say at small and mid-size firms" },
  { name: "CFOs and finance heads", path: "/cfo-database", note: "finance software, audit, advisory" },
  { name: "CIOs and CTOs", path: "/cio-database", note: "IT, cloud, data and security buying" },
  { name: "CMOs and marketing heads", path: "/cmo-database", note: "agencies, martech, media" },
  { name: "COOs and operations heads", path: "/coo-database", note: "operations, logistics, process tools" },
  { name: "HR directors", path: "/hr-director-database", note: "HR tech, benefits, recruitment" },
  { name: "Procurement heads", path: "/procurement-head-database", note: "supplier and sourcing decisions" },
  { name: "Sales heads", path: "/sales-head-database", note: "sales tools, data and training" },
];

export default function ContactListsByRole() {
  return (
    <GuidePage
      path="/b2b-contact-lists-by-role"
      eyebrow="Contact lists by role"
      h1="B2B contact lists by job title,"
      h1Accent="with direct mobile numbers"
      shortAnswer="Pick the job titles that sign off on what you sell, and VitalHawks builds a list of those decision-makers at companies that match your target, each with a direct mobile number and a verified work email, verified by our team. Below are the roles buyers ask for most; any other title can be built to order."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "Your list says \"Head of Finance\", but the person who picks up runs accounts payable. Or the title is right and the person left a year ago. How many calls a week does your team lose to the wrong title?",
            "It seems like the problem is rarely the number of contacts. It is whether each row is the person who actually makes the call. Start with the role, then build the list around it.",
          ],
        },
        {
          h2: "Pick a role",
          paras: [
            "Each page explains who is in that list, which industries buyers usually pair it with, and what each contact includes.",
          ],
          links: roles,
        },
        {
          h2: "Choosing the right titles",
          paras: ["If you run campaigns for clients, repeat this for each one. That is [how we build lead lists for agencies](/lead-lists-for-agencies): one brief and one file per client."],
          list: [
            { title: "Start with who signs.", text: "The person who approves the budget, not only the person who uses the product." },
            { title: "Add the person who feels the problem.", text: "For finance software that might be the financial controller as well as the CFO." },
            { title: "Match title to company size.", text: "At a 20-person company the founder decides; at 2,000 people it is a department head." },
            { title: "Keep it narrow for the first test.", text: "One or two titles in one industry and one country tells you more than a broad list." },
          ],
        },
        {
          h2: "By industry instead?",
          paras: ["If you start from the market rather than the title, browse by industry. Selling insurance to companies? Start with [business insurance leads](/business-insurance-leads), because the policy decides who to call."],
          links: [
            { name: "Financial services", path: "/financial-services" },
            { name: "SaaS companies", path: "/saas-companies-database" },
            { name: "IT companies", path: "/it-company-database" },
            { name: "Manufacturing", path: "/manufacturing-database" },
            { name: "Healthcare", path: "/healthcare-database" },
            { name: "All industries", path: "/Industries" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to see 10 leads for the role you sell to first?"
      related={[
        { name: "How to build a prospect list", path: "/how-to-build-a-prospect-list" },
        { name: "Buy a custom B2B lead list", path: "/buy-b2b-lead-list" },
        { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
        { name: "Pricing", path: "/Pricing" },
      ]}
    />
  );
}
