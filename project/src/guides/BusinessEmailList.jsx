import React from "react";
import GuidePage from "../Component/GuidePage";
import { PRICE_FAQ, SAMPLE_FAQ, SPEED_FAQ } from "./shared";

// Route: /business-email-list
// Searches (India, per month, Dec 2026): business email list 1,000, company
// email list 480, b2b email list 140, email database 110.
export default function BusinessEmailList() {
  return (
    <GuidePage
      path="/business-email-list"
      eyebrow="Business email list"
      h1="Business email list, with a mobile number beside every name"
      shortAnswer="A business email list has the work email addresses of people at companies you want to reach. VitalHawks builds one around your buyers: named people, not info@ addresses, with a work email checked by a person and a direct mobile number next to it. India contacts cost ₹29 per lead, down to ₹24 on 10,000, with both the email and the mobile included."
      offerLine="Not sure it would work for your market?"
      sections={[
        {
          h2: "What happens after you press send?",
          paras: [
            "You send 2,000 emails. A few people open them and two reply. The other 1,998 might be interested, busy or gone, and you have no way to know which.",
            "What if you could ring the ones who opened it? That is why every contact we send has a mobile number as well.",
          ],
        },
        {
          h2: "Not every business email is worth having",
          table: {
            head: ["Type", "Example", "What usually happens"],
            rows: [
              ["Shared inbox", "info@, sales@, contact@", "Read by whoever is free, or by nobody"],
              ["Old work email", "Someone who changed jobs", "Comes back, and too many of these hurt your sending name"],
              ["Personal email", "A Gmail address", "Feels out of place for a business offer"],
              ["Current work email", "The buyer's own address at the company", "Reaches the person you meant to write to"],
            ],
          },
        },
        {
          h2: "Before you send to a new list",
          steps: [
            { title: "Start small.", text: "Send to 30 or 50 people first and read the replies before you send more." },
            { title: "Write to one kind of person.", text: "CFOs of lenders and HR heads of factories should not get the same email." },
            { title: "Ask, don't announce.", text: "One honest question about their work gets more replies than a list of features." },
            { title: "Make it easy to say no.", text: "Tell people how to stop hearing from you, and respect it." },
            { title: "Call the ones who show interest.", text: "An email opens the door. The conversation still happens on the phone." },
          ],
        },
        {
          h2: "Lists people ask us for",
          links: [
            { name: "CEO email list", path: "/ceo-database" },
            { name: "CFO email list", path: "/cfo-database" },
            { name: "CMO email list", path: "/cmo-database" },
            { name: "CIO and CTO email list", path: "/cio-database" },
            { name: "HR email list", path: "/hr-director-database" },
            { name: "Purchase head email list", path: "/procurement-head-database" },
            { name: "All CXOs in India", path: "/cxo-database-india" },
          ],
        },
      ]}
      faqs={[
        { q: "Can I buy emails without mobile numbers?", a: "Yes, tell us if you only need emails. The standard price includes both." },
        { q: "Are the emails checked?", a: "Yes. A person checks each work email before delivery. People do change jobs, so use the list soon after you get it." },
        { q: "Does the free replacement cover emails?", a: "The free replacement on paid plans covers wrong mobile numbers. If you see a pattern of emails failing, tell us and we'll look into it." },
        { q: "Is it legal to email business contacts in India?", a: "India's data protection law covers business contacts too, and its main duties start in May 2027. Our plain-language guide explains what that means and what to ask any provider." },
        PRICE_FAQ,
        SPEED_FAQ,
        SAMPLE_FAQ,
      ]}
      ctaHeading="Would it help to see 10 real ones first?"
      ctaText="Tell us who you want to write to. We build 10 leads, free, each with a work email and a direct mobile, so you can test both."
      related={[
        { name: "India's data law and B2B contacts", path: "/dpdp-act-b2b-data" },
        { name: "Our 100% accuracy guarantee", path: "/verified-email-accuracy" },
        { name: "Company database India", path: "/company-database-india" },
        { name: "Sales Navigator leads with mobiles", path: "/sales-navigator-email-list" },
      ]}
    />
  );
}
