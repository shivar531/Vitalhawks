import React from "react";
import GuidePage from "../Component/GuidePage";

// Route: /dpdp-act-b2b-data
// Searches (India, per month, Dec 2026): dpdp act 60,500, dpdp rules 2025 3,600.
// This page answers the narrower question buyers of contact data ask.
// Sources: PIB release of 17 Nov 2025; DPDP Act 2023 s.3; Rule 1 commencement
// (18 months after 13 Nov 2025). Have a lawyer review before adding advice.
export default function DpdpB2BData() {
  return (
    <GuidePage
      path="/dpdp-act-b2b-data"
      eyebrow="India's data law, for sales teams"
      h1="What the DPDP Act means when you buy B2B contact data"
      shortAnswer="India's Digital Personal Data Protection Act covers business contacts too. A person's name, work email and mobile number are personal data, even at work, and the Act has no separate exemption for B2B. It does leave out data that the person made public themselves, or that the law required someone to publish. The main duties for businesses start in May 2027. This page is general information, not legal advice."
      offerLine="We build B2B contact lists for sales teams, so buyers ask us about this law often. Here is what we've understood, with the official sources, so you can ask your own lawyer better questions."
      sections={[
        {
          h2: "Has your legal team asked where your contacts come from?",
          paras: [
            "If they haven't yet, they probably will. It's an easy question to put off, and an awkward one to answer after a complaint. The good news is that you have time to get this right.",
          ],
        },
        {
          h2: "The dates that matter",
          table: {
            head: ["Date", "What happens"],
            rows: [
              ["August 2023", "Parliament passes the Act"],
              ["13 November 2025", "The Rules are notified. The parts on the Data Protection Board start straight away"],
              ["13 November 2026", "Rules for consent managers begin"],
              ["13 May 2027", "The main duties begin: notice, consent, security, breach reporting and people's rights"],
            ],
          },
          links: [
            { name: "Government summary of the Rules (PDF)", path: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf" },
            { name: "Text of section 3 of the Act", path: "https://banaka.in/law/dpdp/chapter-1" },
          ],
        },
        {
          h2: "Three things sales teams often get wrong",
          list: [
            { title: "\"It's a work number, so it doesn't count.\"", text: "The Act looks at whether the data identifies a person. It doesn't separate work from personal life." },
            { title: "\"It's on the internet, so it's free to use.\"", text: "Only partly. The Act leaves out data the person made public themselves. Something posted by someone else may not qualify, and how far this goes is still being debated." },
            { title: "\"The vendor is responsible, not us.\"", text: "Once you decide why and how to use the data, you may have duties of your own." },
          ],
        },
        {
          h2: "Business information and personal information are not opposites",
          paras: [
            "VitalHawks supplies business information only: who holds which job at which company, and how to reach them at work. You might expect that to fall outside a law about personal data. It doesn't, because a named person with a mobile number can be identified.",
          ],
          table: {
            head: ["Information", "Do we supply it?", "Can the Act apply?"],
            rows: [
              ["Company name, industry, size, city", "Yes", "Not on its own, it is about a company"],
              ["A shared address such as info@", "No, we look for the person", "Usually not, it doesn't point to one person"],
              ["Name with job title and company", "Yes", "Yes"],
              ["Work email and direct mobile of a named person", "Yes", "Yes"],
              ["Home address, ID numbers, bank or health details", "No", "Yes"],
            ],
          },
        },
        {
          h2: "What to ask any data provider, including us",
          steps: [
            { title: "Where did this contact come from?", text: "You want a clear answer about the kind of source, not a general promise." },
            { title: "What do you do when someone asks to be removed?", text: "Ask how they do it and how you will be told." },
            { title: "Will you sign a data processing agreement?", text: "If they hesitate, that tells you something." },
            { title: "When was the contact last checked?", text: "Old data is a risk as well as a waste." },
          ],
        },
        {
          h2: "Good habits to start now",
          list: [
            "Keep a note of where each list came from and when",
            "Contact people only about things that fit their job",
            "Say who you are and how you got their details when they ask",
            "Keep one do-not-contact list and check it before every campaign",
            "Delete contacts you no longer need",
          ],
          paras: ["Calling has its own rules, set by TRAI. We cover those on our calling data page."],
          links: [
            { name: "Rules for sales calls in India", path: "/b2b-calling-data" },
            { name: "How VitalHawks handles personal data", path: "/Privacy" },
          ],
        },
      ]}
      faqs={[
        { q: "Does the DPDP Act apply to B2B data?", a: "Yes, when the data identifies a person. A name with a work email or mobile number does. Details about a company alone, such as its turnover or address, do not." },
        { q: "Is it illegal to buy a B2B contact list in India?", a: "The Act does not ban buying contact lists. It sets duties on how personal data is collected and used. What you need depends on where the data came from and what you do with it, so check your case with a lawyer." },
        { q: "When do businesses have to comply?", a: "The main duties under the Rules start 18 months after they were notified, which is 13 May 2027." },
        { q: "You only supply business information. Does the Act still matter?", a: "Yes. We don't supply private details such as home addresses or ID numbers, but a name with a work email or mobile number still identifies a person. So we treat business contacts as covered by the Act, and suggest you do too." },
        { q: "How does VitalHawks handle this?", a: "Our Privacy Policy explains our sources, how people can ask to be removed and who to contact. We also sign a data processing agreement if you need one." },
      ]}
      ctaHeading="What would your legal team want to know before you buy?"
      ctaText="Bring their questions to a short call, or start with 10 free leads and see the kind of data we deliver."
      related={[
        { name: "B2B calling data", path: "/b2b-calling-data" },
        { name: "Business email list", path: "/business-email-list" },
        { name: "B2B database provider in India", path: "/b2b-database-provider-india" },
        { name: "US cold-calling rules for mobiles", path: "/b2b-cold-calling-mobile-rules" },
      ]}
    />
  );
}
