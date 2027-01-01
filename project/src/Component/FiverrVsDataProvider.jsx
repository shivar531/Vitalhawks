import React from "react";
import GuidePage from "./GuidePage";

// Route: /fiverr-lead-list-vs-data-provider
// Query targets: "buy lead list on Fiverr", "Fiverr lead generation worth it",
// "hire lead list builder vs data provider", "buy custom B2B lead list".
// Search results for these are only Fiverr/Upwork gigs and category pages, so
// this is a neutral buyer guide. Fair tone: no claims about named sellers and
// no gig prices (none quoted with a dated source).

const faqs = [
  {
    q: "Is it worth buying a B2B lead list on Fiverr?",
    a: "It can be, for a small one-off list where an email address is enough and you can check the rows yourself. Before you pay, ask where the data comes from, whether mobile numbers are included and how they were checked, and ask for a small sample built to your own target, not a showcase file.",
  },
  {
    q: "Where do Fiverr lead list sellers get their data?",
    a: "It varies by seller. Many list-building gigs say in their own descriptions that they build lists with tools such as Apollo or LinkedIn Sales Navigator, sometimes with an email finder or verifier on top. Ask each seller which tools and checks they use, so you know whether you are paying for research or for an export you could run yourself.",
  },
  {
    q: "What is the difference between a freelancer, a data tool and a done-for-you data provider?",
    a: "A freelancer builds a list for you, usually by hand or with tools, and quality depends on that one person. A data tool such as Apollo or ZoomInfo gives you a database to search and export yourself, usually on a subscription or credits. A done-for-you provider builds a finished list to your brief, checks it and stands behind it with a replacement policy.",
  },
  {
    q: "What should I ask any lead list seller before paying?",
    a: "Ask where the contacts come from, how emails and phone numbers are verified, whether phone numbers are mobiles, direct dials or switchboards, when the data was last checked, what happens to wrong contacts, and whether you can see a free sample built to your exact target.",
  },
  {
    q: "Do Fiverr lead lists include mobile numbers?",
    a: "Some gigs offer phone numbers, often as an extra, but the type of number is not always stated. A company switchboard and a decision-maker's mobile are very different things on a cold call, so ask which type you are getting and call a few from the sample before you order.",
  },
  {
    q: "How is VitalHawks different from a lead list freelancer?",
    a: "VitalHawks is a mobile-number focused company. Every list is built to your brief around the direct mobile numbers of decision-makers, with verified work emails alongside, human-verified, with a 100% accuracy guarantee: wrong mobiles are replaced free on paid plans. The price is ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts.",
  },
  {
    q: "Can I compare VitalHawks with a Fiverr gig before deciding?",
    a: "Yes. Ask for 10 free verified leads built to the same target you gave the freelancer, check both samples the same way (right person, right title, live email, does the mobile reach them) and pick the one that holds up.",
  },
];

export default function FiverrVsDataProvider() {
  return (
    <GuidePage
      path="/fiverr-lead-list-vs-data-provider"
      eyebrow="Buying guide"
      h1="Buying a lead list on Fiverr vs a data provider:"
      h1Accent="which one fits your outbound?"
      shortAnswer="A Fiverr freelancer can be a sensible choice for a small, one-off email list you will check yourself. If your team calls decision-makers or needs lists every month, a provider that builds to your brief, includes direct mobile numbers, verifies each contact and replaces wrong ones usually costs less per lead that actually reaches someone. Whichever you pick, ask where the data comes from and test a free sample built to your own target first."
      sections={[
        {
          h2: "Does this sound familiar?",
          paras: [
            "You search for a custom B2B lead list and the results are pages of gigs, each with good ratings and a low starting price. They all promise verified leads. How do you tell which one will still look good after your reps have called the first hundred rows?",
            "The gig page tells you the price and the delivery time. It rarely tells you where the contacts came from, what kind of phone number you will get, or what happens when a contact is wrong. Those are the things that decide whether the list pays for itself.",
          ],
        },
        {
          h2: "Freelancer vs data tool vs done-for-you provider",
          table: {
            head: ["", "Fiverr / Upwork freelancer", "Self-serve data tool", "Done-for-you provider (e.g. VitalHawks)"],
            rows: [
              ["Who builds the list", "One seller, by hand or with tools", "You, by searching and exporting", "A research team, to your brief"],
              ["Where the data comes from", "Varies; ask each seller", "The tool's own database", "Researched for your target and checked by hand"],
              ["Phone numbers", "Sometimes, type often not stated", "Depends on plan and credits", "Direct mobile of each decision-maker, on every lead"],
              ["Verification", "Depends on the seller", "Automated, at the tool's level", "Each mobile and work email verified by our team"],
              ["Wrong contacts", "Depends on the seller", "Usually your loss", "Wrong mobiles replaced free on paid plans"],
              ["Price model", "Per gig or per batch", "Seats, subscription or credits", "₹29 per lead (India), ₹36 / about $0.40 (international)"],
              ["Fits best when", "Small one-off email list", "You have time to search and clean data yourself", "You call decision-makers or need lists every month"],
            ],
          },
          paras: [
            "None of these is wrong for everyone. The right choice depends on whether you need phone numbers, how much checking you can do yourself, and how often you need new lists.",
          ],
        },
        {
          h2: "Questions to ask any lead list seller",
          steps: [
            { title: "Where do the contacts come from?", text: "A named tool, a database, or research for your target. If the answer is vague, treat that as the answer." },
            { title: "How is each email verified?", text: "An automated check, a hand check, or both, and when was it last done?" },
            { title: "What kind of phone number is it?", text: "Mobile, direct dial or switchboard. Only one of those reliably reaches the decision-maker." },
            { title: "Is the person still in that role?", text: "Ask how job changes are checked. A live number for someone who left is still a wasted call." },
            { title: "What happens when a contact is wrong?", text: "A replacement policy shows the seller stands behind the data." },
            { title: "Can I see a free sample built to my target?", text: "Not a showcase list. Your roles, your industry, your country." },
          ],
        },
        {
          h2: "How to compare two samples fairly",
          list: [
            { title: "Give both the same brief.", text: "Same job titles, industry, company size and country." },
            { title: "Check the people.", text: "Spot-check names on LinkedIn: right person, right title, same company." },
            { title: "Check the emails.", text: "Run them through any email verifier you trust." },
            { title: "Call the numbers.", text: "Note who answers: the person, a desk voicemail or a receptionist." },
            { title: "Work out the real cost.", text: "Price divided by the contacts that passed your checks, not by the rows in the file." },
          ],
        },
        {
          h2: "Where VitalHawks fits",
          paras: [
            "VitalHawks builds custom B2B lists around the direct mobile numbers of decision-makers, with verified work emails alongside, for teams selling into the US, UK and UAE. Each lead has name, title, company, direct mobile and work email, every mobile and email is verified by our team, and wrong mobiles are replaced free on paid plans.",
            "If you are weighing a gig against a provider, the simplest test is to run both on the same brief. Ask us for 10 free verified leads and compare them with the freelancer's sample row by row.",
          ],
          links: [
            { name: "Buy a custom B2B lead list", path: "/buy-b2b-lead-list" },
            { name: "Done-for-you lead lists", path: "/done-for-you-lead-lists" },
            { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to compare 10 free leads with the gig's sample?"
      related={[
        { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
        { name: "Business contact vs landline number", path: "/direct-dial-vs-mobile" },
        { name: "What a 100% accuracy guarantee means", path: "/verified-email-accuracy" },
        { name: "How to build a prospect list", path: "/how-to-build-a-prospect-list" },
      ]}
    />
  );
}
