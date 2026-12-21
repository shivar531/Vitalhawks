import React from "react";
import GuidePage from "./GuidePage";

// Route: /facility-manager-database
// Query targets: "facility managers email list", "facilities director phone
// numbers", "facility manager contact list", "facilities managers list UK/UAE".
// Buyers: firms selling cleaning, security, HVAC, maintenance and FM software.
// The facility vs property manager split follows IFMA's FMJ article (checked
// December 2026). Offer facts as confirmed in GuidePage.jsx, B2BDataUK.jsx and
// AlternativeLayout.jsx. No contact counts: lists are built per brief.

const SOURCE_FMJ = "https://fmj.ifma.org/facility-management-vs.-property-management";

const faqs = [
  {
    q: "What is a facility manager contact list?",
    a: "A list of the people who run buildings and sites at the companies you sell to: facility managers, facilities directors and heads of facilities. From VitalHawks, each contact comes with name, job title, company, direct mobile number and a verified work email, built to your target industries, company sizes and locations.",
  },
  {
    q: "Do I get facility managers' direct mobile numbers?",
    a: "Yes. Every lead is built around the person's direct mobile number, checked by hand, with a verified work email alongside. On paid plans, any wrong mobile number is replaced free.",
  },
  {
    q: "Which job titles can I include?",
    a: "Facility or facilities manager, facilities director, head of facilities, head of FM, building operations manager, maintenance manager and workplace manager are common choices. At smaller companies the person may be an operations manager or the owner. You tell us which titles count and we build to that.",
  },
  {
    q: "Are facility managers and property managers the same?",
    a: "No. A facility manager looks after the day-to-day running of a building: repairs, HVAC, security, cleaning and grounds. A property manager handles the owner's side: leasing, rent, budgets and tenants. Some companies use the titles loosely, so tell us which one buys from you, or ask for both.",
  },
  {
    q: "Can I get facilities managers in the UK and the UAE?",
    a: "Yes. We build lists for teams selling into the US, the UK and the UAE. For example, heads of facilities at private hospitals in the UK, or facilities managers at hotel groups in Dubai.",
  },
  {
    q: "How much does a facility manager list cost?",
    a: "$1.25 per verified lead on the 3,000-lead plan, in USD. There are no seats, credits or subscription, and the direct mobile number is included in that price.",
  },
  {
    q: "How long does it take?",
    a: "The list is built by hand from your brief and delivered within 48 hours.",
  },
  {
    q: "Are the numbers checked against do-not-call lists?",
    a: "US mobile numbers are checked against the National Do Not Call Registry before delivery, and UK mobile numbers against TPS and CTPS. The registers change, so screen again if you call from the list later. This is general information, not legal advice.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. Send the titles, industry and location you sell to and we build 10 verified leads free. Dial the mobiles, check the emails, then decide.",
  },
];

export default function FacilityManagerDatabase() {
  return (
    <GuidePage
      path="/facility-manager-database"
      eyebrow="Contact list by role"
      h1="Facility manager contact list,"
      h1Accent="with direct mobile numbers"
      shortAnswer="VitalHawks builds custom lists of facility managers, facilities directors and heads of facilities in the US, UK and UAE. Each contact has a direct mobile number and a verified work email, both checked by hand. It costs $1.25 per lead on the 3,000-lead plan, and you can test 10 leads free first."
      offerLine="You choose the job titles, industries, company sizes and locations. Accuracy is 95% at delivery, wrong mobile numbers are replaced free on paid plans, and the list arrives within 48 hours of your brief."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "You sell cleaning, security, HVAC or maintenance. Your rep calls the head office number, asks for whoever looks after the building, and gets passed to a general inbox. How many of last week's calls ended that way?",
            "Running a building often means being on site or with a contractor, not at a desk. A desk line or a switchboard can ring where nobody is sitting. A mobile goes with them.",
          ],
        },
        {
          h2: "Who is on the list",
          paras: ["You pick the titles. These are the ones to consider, and when each one makes sense."],
          table: {
            head: ["Job title", "Usually responsible for", "Worth including when"],
            rows: [
              ["Facility or facilities manager", "Day-to-day running of one or more buildings", "You sell a service used on site: cleaning, repairs, security, grounds"],
              ["Facilities director or head of facilities", "Budgets, contracts and standards across sites", "Your contract covers several sites or needs senior sign-off"],
              ["Building operations or maintenance manager", "Equipment, repairs and engineering teams", "You sell HVAC, electrical, lifts, parts or maintenance software"],
              ["Workplace manager", "Office space, moves and employee services", "You sell to office-based companies"],
              ["Operations manager or owner", "Everything, including the building", "You sell to smaller companies with no facilities team"],
            ],
          },
        },
        {
          h2: "Facility manager or property manager?",
          paras: [
            "Many lists mix the two, and it wastes calls. IFMA's own magazine separates them. Facility managers oversee building operations: HVAC, plumbing and electrical repairs, security systems, cleaning and landscaping, and the contracts with those vendors. Property managers handle the owner's side: leasing, rent, budgets and tenants.",
            "So if you sell a service that keeps a building running, start with facility managers. If you sell to landlords or into leased buildings, you may want property managers as well. Say which one you need in your brief.",
          ],
          links: [
            { name: "IFMA FMJ: facility vs property management", path: SOURCE_FMJ, note: "checked December 2026" },
          ],
        },
        {
          h2: "Example briefs",
          paras: ["A narrow brief gives you a list you can use with one script. Three examples of how to write one:"],
          list: [
            { title: "US, commercial cleaning:", text: "facilities managers and directors at private schools and medical groups in Texas, 100 to 1,000 employees." },
            { title: "UK, security services:", text: "heads of facilities at logistics and warehousing companies in the Midlands, 200 or more employees." },
            { title: "UAE, HVAC maintenance:", text: "facilities managers and chief engineers at hotels and hospitals in Dubai and Abu Dhabi." },
          ],
        },
        {
          h2: "What to check before you buy any facility manager list",
          steps: [
            { title: "Ask for a sample in your own segment.", text: "Same titles, industry and location you will call, not a showcase file." },
            { title: "Check there is a named person on every row.", text: "Some lists sold under this heading are lists of facilities companies with a main number, not people." },
            { title: "Ask what type of number it is.", text: "Direct mobile, desk line or head office. If the column just says phone, ask." },
            { title: "Dial ten numbers.", text: "Count how many reach the person named on the row." },
            { title: "Compare cost per person reached.", text: "Divide the price by the contacts that passed your check, not by the rows in the file." },
          ],
        },
        {
          h2: "Ready-made list, data tool or custom list",
          table: {
            head: ["", "Ready-made list", "Self-serve data tool", "VitalHawks custom list"],
            rows: [
              ["What you get", "An existing file for the job title", "A search tool your team runs", "A new list built to your brief"],
              ["Phone numbers", "Ask the seller which type", "Depends on the tool, plan and contact", "Direct mobile on every lead, checked by hand"],
              ["Who builds and checks it", "Ask the seller when it was last checked", "Your team", "Our research team"],
              ["How you pay", "Per file or per record", "Usually a subscription, seats or credits", "$1.25 per lead on the 3,000-lead plan"],
              ["Fits best when", "You want volume for email at a low price", "Reps look up contacts every day", "You want to call a defined set of buyers"],
            ],
          },
          paras: [
            "To be fair to the other two: a ready-made file can cost less per row, and a tool is faster for one-off lookups. A custom list makes sense when a wrong number costs your team more than the lead does.",
          ],
          links: [
            { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
            { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
            { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to call 10 facility managers before you decide?"
      ctaText="Tell us the titles, industry and location you sell to. We build 10 verified leads to that brief for free, each with a direct mobile number and a work email. Call them yourself, then decide."
      related={[
        { name: "B2B contact lists by role", path: "/b2b-contact-lists-by-role" },
        { name: "Procurement head database", path: "/procurement-head-database" },
        { name: "COO database", path: "/coo-database" },
        { name: "Real estate database", path: "/real-estate-database" },
        { name: "Manufacturing database", path: "/manufacturing-database" },
      ]}
    />
  );
}
