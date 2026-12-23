import React from "react";
import GuidePage from "../Component/GuidePage";
import { PRICE_FAQ, WRONG_FAQ, SAMPLE_FAQ, SPEED_FAQ } from "./shared";

// Route: /cxo-database-india
// Searches (India, per month, Dec 2026): ceo email list 210, c level executives
// email list 90, cfo email list 90, director database 70, cxo database 10.
// Delivered volumes are the same figures shown on the homepage.
export default function CXODatabaseIndia() {
  return (
    <GuidePage
      path="/cxo-database-india"
      eyebrow="CXO database India"
      h1="CXO database India: reach the person who signs"
      shortAnswer="A CXO database lists the top decision-makers at companies: CEOs, managing directors, founders, CFOs, CTOs, CIOs, CMOs, CHROs and COOs. VitalHawks builds yours to order, with each person's direct mobile number and work email checked by a person before you get it. India contacts cost ₹29 per lead, down to ₹24 on 10,000 leads, and you can call 10 of them free before you pay."
      offerLine="Not sure it would work for your market?"
      sections={[
        {
          h2: "How far up does your team really get?",
          paras: [
            "Think about your last ten deals that went quiet. How many were with someone who liked the idea but had to ask their boss?",
            "It's not that your team can't talk to a CXO. It's that they rarely get the chance. The number on the website goes to reception, and the email goes to an assistant.",
          ],
        },
        {
          h2: "Who is in the list, and what they usually decide",
          table: {
            head: ["Role", "Titles we look for", "Usually decides on", "Contacts delivered in 12 months"],
            rows: [
              ["CEO and MD", "CEO, Managing Director, Director, President", "New partners, big spends, direction", "100,000+"],
              ["CMO", "CMO, Marketing Head, VP Marketing", "Agencies, campaigns, marketing tools", "80,000+"],
              ["Founder", "Founder, Co-founder", "Almost everything in a small company", "50,102"],
              ["CHRO", "CHRO, HR Head, VP HR", "Hiring, training, HR software, benefits", "50,000+"],
              ["CRO", "Sales Head, VP Sales, CRO", "Sales tools, training, lead generation", "45,000+"],
              ["CFO", "CFO, Finance Head, VP Finance", "Budgets, lending, audit, finance software", "31,123"],
              ["COO", "COO, Operations Head, Plant Head", "Vendors, logistics, equipment", "30,000+"],
              ["CTO and CIO", "CTO, CIO, IT Head", "Software, cloud, security", "22,345"],
            ],
          },
          paras: ["The last column is what we delivered to clients across all markets, not only India."],
        },
        {
          h2: "The right CXO changes with the size of the company",
          list: [
            { title: "Up to 50 people.", text: "Go to the founder. There may be a finance or marketing person, but the founder still decides." },
            { title: "50 to 500 people.", text: "Go to the department head, and keep the MD informed. This is where a call often moves fastest." },
            { title: "Above 500 people.", text: "Start one level below the CXO. The VP or head runs the project and takes it up when they are convinced." },
          ],
          paras: ["Tell us what you sell and what it costs. We'll suggest which level to ask for, so you don't pay for titles that won't take the call."],
        },
        {
          h2: "What to say when a CXO picks up",
          paras: [
            "You have about ten seconds, and they can hear a script. Say who you are, why you called them and not someone else, and ask one question about their business. Then let them talk.",
            "The list helps here. When you know the company's size, city and industry before you dial, your first question can be about them and not about you.",
          ],
          links: [
            { name: "CEO database", path: "/ceo-database" },
            { name: "CFO database", path: "/cfo-database" },
            { name: "CIO and CTO database", path: "/cio-database" },
            { name: "CMO database", path: "/cmo-database" },
            { name: "HR head database", path: "/hr-director-database" },
            { name: "COO database", path: "/coo-database" },
          ],
        },
      ]}
      faqs={[
        { q: "Do you give the personal mobile number of the CEO?", a: "We give the direct mobile number the person uses for business, where we can find and check it. If we can't confirm a number for someone, they don't go in your list." },
        { q: "Can I get a CEO email list only?", a: "Yes, you can ask for emails only. Most clients take both, because a call and an email together are easier to notice than an email alone." },
        { q: "Can I choose the industry and city?", a: "Yes. For example, CFOs of private lenders in Mumbai, or founders of SaaS companies in Bengaluru with 20 to 200 people." },
        SPEED_FAQ,
        PRICE_FAQ,
        WRONG_FAQ,
        SAMPLE_FAQ,
      ]}
      ctaHeading="Which CXO have you been trying to reach?"
      ctaText="Tell us the role, the industry and the city. We build 10 verified leads to that brief, free. Call them and see who picks up."
      related={[
        { name: "Company database India", path: "/company-database-india" },
        { name: "B2B contact lists by role", path: "/b2b-contact-lists-by-role" },
        { name: "Business email list", path: "/business-email-list" },
        { name: "India's data law and B2B contacts", path: "/dpdp-act-b2b-data" },
      ]}
    />
  );
}
