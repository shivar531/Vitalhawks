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
      shortAnswer="Calling data is a list of people and phone numbers for your sales team to call. VitalHawks supplies B2B calling data only: decision-makers at companies, each with a direct mobile number checked by a person, plus the work email, job title, company and city. India contacts cost ₹29 each, down to ₹24 on 10,000. India numbers are checked against the DND list before you get them. We don't sell consumer numbers."
      offerLine="Not sure it would work for your market?"
      sections={[
        {
          h2: "How many of yesterday's calls reached the right person?",
          paras: [
            "Say a caller makes 80 calls a day. If half the numbers are switched off, wrong or go to an office line, that caller has really made 40. You pay for all 80.",
            "It sounds like a small thing until you count it over a month and a team of five. And the callers feel it first. Bad data is one of the quickest ways to make a good caller give up.",
          ],
        },
        {
          h2: "Calling data that works, and calling data that doesn't",
          table: {
            head: ["Check", "Data that wastes the day", "Data worth calling"],
            rows: [
              ["Number", "Office line or call centre number", "The person's direct mobile"],
              ["Person", "Name with no job title", "Name, title and company"],
              ["Age", "Nobody knows", "Researched for this order"],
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
            { name: "US rules for calling mobiles", path: "/b2b-cold-calling-mobile-rules" },
          ],
        },
      ]}
      faqs={[
        { q: "Do you sell calling data for loans, credit cards or insurance to individuals?", a: "No. We only supply business contacts: decision-makers at companies, for teams that sell to companies." },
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
        { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
        { name: "B2B database provider in India", path: "/b2b-database-provider-india" },
        { name: "India's data law and B2B contacts", path: "/dpdp-act-b2b-data" },
      ]}
    />
  );
}
