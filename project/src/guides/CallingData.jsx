import React from "react";
import GuidePage from "../Component/GuidePage";
import { PRICE_FAQ, WRONG_FAQ, SAMPLE_FAQ, SPEED_FAQ } from "./shared";

// Route: /b2b-calling-data
// Searches (India, per month, Dec 2026): calling data 1,300, tele calling data
// 320, calling data provider 110, mobile number database 110.
// Calling rules: TRAI press release 11/2025 (12 Feb 2025) and TRAI press
// release 91/2026 (10 July 2026). Re-check before editing that section.
export default function CallingData() {
  return (
    <GuidePage
      path="/b2b-calling-data"
      eyebrow="B2B calling data"
      h1="B2B calling data for teams that sell by phone"
      shortAnswer="VitalHawks provides B2B calling data: the direct mobile numbers of decision-makers, along with their work email, job title, company and city. Our team verifies every number and checks India numbers against the DND list before delivery. Prices start at ₹29 per lead and go down to ₹24 on 10,000 leads. We provide business contacts only, not consumer numbers."
      offerLine="Not sure it would work for your market?"
      sections={[
        {
          h2: "By 11 am, your caller already knows what kind of day it will be",
          paras: [
            "First call, switched off. Second call, \"wrong number\". Third call, someone who left that company two years ago and is tired of saying so. By the tenth call, your caller has stopped selling and started hoping nobody picks up.",
            "In the evening, the report says 80 calls made. It does not say how many of those 80 were the person you wanted. When did you last ask?",
            "You could change the script. You could change the caller. But what if the problem is the list you gave them?",
          ],
        },
        {
          h2: "Calling data that works, and calling data that doesn't",
          paras: [
            "Put this table next to the list you use now. Then see [how the main mobile number providers compare](/mobile-number-providers-compared). If you sell insurance to companies, we have a separate page for [business insurance leads](/business-insurance-leads).",
          ],
          table: {
            head: ["Check", "Data that wastes the day", "Data worth calling"],
            rows: [
              ["Number", "A wrong number, or a number for the whole company", "The person's direct mobile"],
              ["Person", "Name with no job title", "Name, title and company"],
              ["Last checked", "The seller cannot tell you", "Checked for your order, before delivery"],
              ["Repeats", "Same contact in every batch", "Checked against what you already received"],
              ["DND list", "Nobody checked", "Checked before delivery"],
              ["Wrong numbers", "Your problem", "Replaced free on paid plans"],
            ],
          },
        },
        {
          h2: "What each row has",
          list: ["Name and job title", "Direct mobile number", "Work email", "Company, industry and size", "City", "A score, so callers start with the best fit"],
        },
        {
          h2: "Rules for sales calls in India",
          paras: [
            "TRAI, the telecom regulator, sets rules for promotional calls, and they apply to businesses of every size. Here is the short version. It is general information, not legal advice.",
          ],
          list: [
            { title: "Number series.", text: "Promotional calls are meant to come from the 140 series. In February 2025 TRAI restricted the use of normal 10-digit numbers for telemarketing." },
            { title: "Registration.", text: "Businesses register with a telecom provider before they use these number series." },
            { title: "Do Not Disturb.", text: "People can opt out of promotional calls on the DND registry, and those choices must be respected. We check India numbers against the DND list before delivery. People can join it at any time, so check again before a later campaign." },
            { title: "When someone says no.", text: "Mark it and don't call again." },
          ],
          links: [
            { name: "TRAI's 2025 changes, official release", path: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2102413" },
            { name: "TRAI's July 2026 note on 140 and 1600 numbers, reported by MediaNama", path: "https://www.medianama.com/2026/07/223-trai-releases-clarification-designated-promotional-transactional-number-series/" },
            { name: "Cold calling rules by country", path: "/b2b-cold-calling-mobile-rules" },
          ],
        },
      ]}
      faqs={[
        { q: "Do you provide calling data for loans, credit cards or insurance to individuals?", a: "No. We provide business contacts only, for teams whose customers are other companies." },
        { q: "Is B2B exempt from the Do Not Disturb rules?", a: "Don't assume so. The rules cover promotional calls and we know of no general exemption for B2B. Speak to your telecom provider about registration before you start." },
        { q: "Are your India numbers checked against the DND list?", a: "Yes. We check them before delivery. If you call from the same list weeks later, check it again, because people can register at any time." },
        { q: "Can I get calling data for one city, like Gurgaon or Pune?", a: "Yes. Tell us the city, the industry and the job titles. We build the list for that brief." },
        SPEED_FAQ,
        PRICE_FAQ,
        WRONG_FAQ,
        SAMPLE_FAQ,
      ]}
      ctaHeading="What would your callers do with 10 good numbers tomorrow morning?"
      ctaText="Tell us who you sell to. We build 10 verified leads with direct mobiles, free. Give them to your best caller and see."
      related={[
        { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
        { name: "Business contact vs landline number", path: "/direct-dial-vs-mobile" },
        { name: "B2B database provider in India", path: "/b2b-database-provider-india" },
      ]}
    />
  );
}
