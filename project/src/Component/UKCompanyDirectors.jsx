import React from "react";
import GuidePage from "./GuidePage";

// Route: /uk-company-directors-database
// Query targets: "UK company directors contact list", "UK company directors
// mobile numbers", "Companies House director phone number", "how to contact a
// company director UK", "UK directors database".
// Facts checked on 22 December 2026:
// - gov.uk "Your personal information on the Companies House register": a
//   director's name, nationality, month and year of birth and a service
//   address are public; the home address is kept on a private register.
//   No phone number or email is published for directors.
// - ukphonebook.com/pricing: free Director Search (Companies House data);
//   "Director Details" costs 10 credits; credits from £10 for 40.
// - pipeline.zoominfo.com/sales/b2b-data-providers-uk (dated 11/12/2026):
//   8 providers, does not cover director data from Companies House.
// - TPS / CTPS and the 28-day screen: same wording as /b2b-data-uk (live).
// VitalHawks facts used are the confirmed ones in GuidePage.jsx. No claim that
// VitalHawks builds lists from Companies House data. No delivery-time promise.

const CH_GUIDE_URL =
  "https://www.gov.uk/guidance/your-personal-information-on-the-companies-house-register";
const CH_SEARCH_URL = "https://find-and-update.company-information.service.gov.uk/";

const faqs = [
  {
    q: "Does Companies House show a director's phone number or email?",
    a: "No. The public register shows a director's name, nationality, month and year of birth, a service address and the companies they are appointed to. It does not publish phone numbers or email addresses, and the home address is kept on a private register.",
  },
  {
    q: "How do I get the mobile number of a UK company director?",
    a: "Find the right director on Companies House or the company website first, then get their direct mobile from a B2B data provider or a custom list supplier. Ask the supplier whether each number is the director's own mobile or a company line, how it was checked, and whether it was screened against TPS and CTPS.",
  },
  {
    q: "Can I cold call a UK company director on their mobile?",
    a: "Live B2B sales calls are allowed under PECR, but you should not call a number registered on TPS (individuals, sole traders and some partnerships) or CTPS (companies) unless that person has told you they are happy to get your calls. The ICO expects you to screen numbers against both registers before you call, even on a bought list, and a screen more than 28 days old can miss new registrations. This is general information, not legal advice.",
  },
  {
    q: "Are VitalHawks UK mobile numbers checked against TPS and CTPS?",
    a: "Yes. UK mobile numbers are checked against TPS and CTPS before delivery. Both registers change, so screen again before you call if you use the list weeks later.",
  },
  {
    q: "Is it legal to buy a list of UK company directors?",
    a: "Buying B2B contact data is common in the UK, but you are responsible for how you use it. Under UK GDPR you need a lawful basis, which for B2B outreach is usually legitimate interests, you must tell people where you got their details, and you must stop when someone objects. PECR adds the TPS and CTPS rules for calls. This is general information, not legal advice.",
  },
  {
    q: "Which UK directors can you build a list of?",
    a: "Any decision-maker role you sell to, such as managing directors, finance directors, sales directors, operations directors and owners of small and mid-sized companies. Tell us the role, industry, company size and region, and we build the list around each person's direct mobile number with a work email alongside.",
  },
  {
    q: "How much does a UK directors list cost?",
    a: "$1.25 per verified lead on the 3,000-lead plan. Each lead has the director's name, title, company, direct mobile number and work email. Wrong mobile numbers are replaced free on paid plans.",
  },
  {
    q: "Can I test a UK directors list before paying?",
    a: "Yes. We build 10 verified leads to your brief for free, with no card and no contract. Call the numbers yourself and judge the list before you order.",
  },
];

export default function UKCompanyDirectors() {
  return (
    <GuidePage
      path="/uk-company-directors-database"
      eyebrow="UK buying guide"
      h1="UK company directors:"
      h1Accent="how to reach them on their direct mobile"
      shortAnswer="Companies House tells you who the directors of a UK company are, for free, but it does not publish their phone numbers or email addresses. To call a director you need their direct mobile from a data provider or a custom list, checked against TPS and CTPS before you dial. VitalHawks builds UK director lists around hand-verified direct mobiles with work emails, at $1.25 a lead, and you can test 10 leads free first."
      sections={[
        {
          h2: "Found the right director, but no way to call them?",
          paras: [
            "Companies House gives you the name. The company website gives you a switchboard. The switchboard puts you through to a gatekeeper, and the gatekeeper takes a message.",
            "If your team sells by phone, a director's name without their own number is only half a lead.",
          ],
        },
        {
          h2: "What Companies House does and does not show",
          paras: [
            "The Companies House register is free to search and covers UK limited companies and LLPs. For each director it shows the details below. Sole traders and most partnerships are not on it at all.",
          ],
          table: {
            head: ["Detail", "On the public register?"],
            rows: [
              ["Full name", "Yes"],
              ["Companies they are a director of, with appointment dates", "Yes"],
              ["Nationality, and month and year of birth", "Yes"],
              ["Service address (for post)", "Yes, often the company's registered office"],
              ["Home address", "No, kept on a private register"],
              ["Phone number", "No"],
              ["Email address", "No"],
            ],
          },
          links: [
            { name: "Companies House: what is public about directors", path: CH_GUIDE_URL },
            { name: "Search the Companies House register", path: CH_SEARCH_URL },
          ],
        },
        {
          h2: "Four ways to get from a director's name to a call",
          table: {
            head: ["Route", "What you get", "What you still have to do"],
            rows: [
              [
                "Companies House search",
                "Free: names, appointments, service address",
                "Find a phone number and email yourself",
              ],
              [
                "Director search sites",
                "Companies House data repackaged, often paid per report (for example, credits from £10 for 40 on one site)",
                "Usually still no mobile or email; check what a report includes before you pay",
              ],
              [
                "UK B2B databases and list suppliers",
                "Large self-serve files or exports with emails and phone numbers",
                "Ask whether phones are mobiles or company lines, how fresh they are, and when they were TPS/CTPS screened",
              ],
              [
                "Custom list built to your brief",
                "The directors you asked for, each with a direct mobile and work email, checked by hand",
                "Call them, and screen again if you use the list weeks later",
              ],
            ],
          },
        },
        {
          h2: "How a VitalHawks UK directors list works",
          steps: [
            { title: "Tell us who you sell to.", text: "The director role, industry, company size and region, and anyone to leave out." },
            { title: "We build the list around direct mobiles.", text: "Each lead is the decision-maker's own mobile number, with a work email alongside." },
            { title: "Every mobile and email is checked by hand.", text: "95% accuracy at delivery. UK mobiles are checked against TPS and CTPS before delivery." },
            { title: "You get the file and keep it.", text: "Name, title, company, direct mobile and work email for each director. Wrong mobiles are replaced free on paid plans." },
          ],
        },
        {
          h2: "Which UK directors buyers ask us for",
          list: [
            "Managing directors and owners of small and mid-sized companies",
            "Finance directors and CFOs",
            "Sales, commercial and marketing directors",
            "Operations, HR and IT directors",
          ],
          paras: [
            "UK companies often use \"director\" for board-level roles, while the same job in a US company may be called a VP or head of. Tell us the titles your buyers actually use and we match them.",
          ],
          links: [
            { name: "Finance directors (CFO list)", path: "/cfo-database" },
            { name: "Sales directors and heads of sales", path: "/sales-head-database" },
            { name: "HR directors", path: "/hr-director-database" },
            { name: "Contact lists by role", path: "/b2b-contact-lists-by-role" },
          ],
        },
        {
          h2: "Before you call a UK director",
          paras: [
            "Live B2B sales calls are allowed under PECR, but not to numbers on TPS or CTPS unless that person has agreed to your calls. Screen again before calling if your list is more than 28 days old. Under UK GDPR, tell people where you got their details and stop when they object. This is general information, not legal advice.",
          ],
          links: [
            { name: "UK B2B lead lists and TPS checks", path: "/b2b-data-uk" },
            { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
            { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to call 10 UK directors before you decide?"
      ctaText="Tell us which UK directors you sell to. We build 10 verified leads to that brief for free, each with a direct mobile number and a work email. Call them yourself, then decide."
      related={[
        { name: "UK B2B lead lists", path: "/b2b-data-uk" },
        { name: "CEO and founder mobiles", path: "/ceo-database" },
        { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
        { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
        { name: "Get 10 free leads", path: "/SampleList" },
      ]}
    />
  );
}
