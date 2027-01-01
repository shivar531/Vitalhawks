import React from "react";
import GuidePage from "./GuidePage";

// Route: /b2b-cold-calling-mobile-rules
// Query targets: "is it legal to cold call cell phones B2B", "TCPA B2B cold
// calling mobile numbers", "TCPA changes November 2026".
// Guide approved by Shiva on 12 Dec 2026. General information, not legal advice.
// Sources checked 12 Dec 2026: FTC Q&A on the Do Not Call provisions of the TSR;
// FCC revocation-of-consent order published in the Federal Register on
// 26 Oct 2026, effective 25 Nov 2026.
// Copy follows Shiva's NEPQ / Chris Voss style.

const FTC_URL = "https://www.ftc.gov/business-guidance/resources/qa-telemarketers-sellers-about-dnc-provisions-tsr-0";
const FR_URL = "https://www.federalregister.gov/documents/2026/10/26/2026-21821/enhancing-the-ability-of-consumers-to-control-the-robocalls";

const faqs = [
  {
    q: "Is it legal to cold call a business decision-maker's cell phone in the US?",
    a: "In general, a live call that a person dials manually to sell to a business is allowed. The TCPA's tightest limits are on calls to cell phones made with an autodialer or an artificial or prerecorded voice, and on texts sent that way, which need the person's prior consent. Many decision-makers use one mobile for work and personal life, so treat a mobile on the National Do Not Call Registry as personal. This is general information, not legal advice.",
  },
  {
    q: "Does the National Do Not Call Registry apply to B2B calls?",
    a: "The FTC says most calls to a business made to sell to that business are exempt from its Do Not Call rules. The catch is that a mobile number can belong to a person as much as to their job. If a mobile is on the Registry, the safe course is to treat it as personal and not call it for sales.",
  },
  {
    q: "Can I use an AI voice or a voicemail drop on a mobile number?",
    a: "Treat both as an artificial or prerecorded voice. Under the TCPA, calls to cell phones that use one need the person's prior consent, and for marketing that means prior express written consent. A live call dialed by a person does not fall into this group.",
  },
  {
    q: "What changed in the TCPA rules in November 2026?",
    a: "New FCC rules on revoking consent took effect on 25 November 2026. Callers can now name one or more exclusive ways to opt out, such as a key-press opt-out on calls or standard reply words on texts (stop, quit, end, revoke, opt-out, cancel and unsubscribe), if they disclose them clearly. An opt-out from marketing still covers all future marketing from that caller, and opt-outs must be honored within 10 business days.",
  },
  {
    q: "What if a prospect asks me not to call again?",
    a: "Stop calling them and add the number to your own company do-not-call list. Keeping that list, and honoring it, is part of the safe harbor rules for telemarketing.",
  },
  {
    q: "Do state laws add more rules?",
    a: "Yes. Some states have their own telemarketing laws that are stricter on automated dialing, calling hours and how often you call the same person. Check the rules for the states your prospects are in.",
  },
  {
    q: "Are VitalHawks US mobile numbers checked against the Do Not Call Registry?",
    a: "Yes. US mobile numbers on our lists are scrubbed against the National Do Not Call Registry before delivery. The Registry changes, so scrub again if you call from the list much later.",
  },
];

export default function ColdCallingMobileRules() {
  return (
    <GuidePage
      path="/b2b-cold-calling-mobile-rules"
      eyebrow="US calling rules"
      h1="Can you cold call a decision-maker's mobile in the US?"
      h1Accent="The B2B rules in plain words, updated for November 2026"
      shortAnswer="In general, yes, if a person dials the call manually and talks live. The TCPA's tightest limits are on calls to cell phones made with an autodialer or an artificial or prerecorded voice (AI voices and voicemail drops included) and on texts sent that way: those need the person's prior consent. Most sales calls to businesses are exempt from the National Do Not Call rules, but a mobile is often personal too, so skip mobiles on the Registry and honor every request to stop. This is general information, not legal advice."
      offerLine="General information, not legal advice. Checked on 12 December 2026."
      sections={[
        {
          h2: "Are you worried one call could cost more than the whole list?",
          paras: [
            "It seems like every few months someone posts about a TCPA lawsuit, and suddenly your team is nervous about dialing mobiles at all. Under the TCPA, a person can claim $500 for each violating call or text, and up to $1,500 if a court finds it was willful. That is why it pays to know which calls the rules really target.",
            "The short version: the law goes after automation, not after a rep picking up the phone. Most risk sits in how you dial, what you play, and whether you honor people who say no.",
          ],
        },
        {
          h2: "What the rules cover, call by call",
          table: {
            head: ["Type of contact to a mobile", "What you need", "Notes"],
            rows: [
              ["Live call, dialed by a person", "No prior consent under the TCPA", "Skip numbers on the Do Not Call Registry and honor stop requests"],
              ["Call using an autodialer", "Prior consent; written consent for marketing", "Check what your dialer does before you use it on mobiles"],
              ["AI voice or prerecorded message", "Prior consent; written consent for marketing", "Voicemail drops count as prerecorded"],
              ["Marketing text message", "Prior express written consent if sent with an autodialer", "Honor stop, quit, end, revoke, opt-out, cancel and unsubscribe"],
              ["Email to a work address", "Not covered by the TCPA", "CAN-SPAM applies: a working opt-out and an honest subject line"],
            ],
          },
        },
        {
          h2: "Does the Do Not Call Registry apply to B2B calls?",
          paras: [
            "Mostly not. The FTC says most calls to a business made to sell to that business are exempt from its Do Not Call rules. The trouble is that many decision-makers use one mobile for work and for their personal life. If that mobile is on the National Do Not Call Registry, a court could treat it as a personal number.",
            "The safe habit is simple: do not make sales calls to mobiles on the Registry, keep your own company do-not-call list, and stop calling anyone who asks you to. Call between 8 a.m. and 9 p.m. in the person's own time zone.",
          ],
          links: [
            { name: "FTC: Q&A on the Do Not Call rules", path: FTC_URL },
          ],
        },
        {
          h2: "What changed on 25 November 2026?",
          list: [
            { title: "Exclusive opt-out methods.", text: "You can name one or more ways for people to opt out, such as a key-press opt-out on calls, standard reply words on texts, or a set website or phone number, if you disclose them clearly." },
            { title: "Standard reply words for texts.", text: "Stop, quit, end, revoke, opt-out, cancel and unsubscribe." },
            { title: "Marketing opt-outs still cover all marketing.", text: "If someone opts out of your sales calls or texts, that applies to all your future marketing to them." },
            { title: "Ten business days.", text: "Opt-outs must be honored within a reasonable time, and no later than 10 business days." },
          ],
          links: [
            { name: "Federal Register: the FCC's revocation-of-consent rules", path: FR_URL },
          ],
        },
        {
          h2: "Questions to ask any seller of mobile numbers",
          list: [
            "Are US mobiles scrubbed against the National Do Not Call Registry, and when was it done?",
            "Is each number the person's own direct mobile, and how was that checked?",
            "What happens if a number turns out to be wrong?",
            "Will you build a sample to my own target so I can test it first?",
          ],
        },
        {
          h2: "Where VitalHawks fits",
          paras: [
            "VitalHawks builds custom lists around the direct mobile numbers of decision-makers in India, the US, UK and UAE, with work emails alongside, verified by our team. US mobile numbers are scrubbed against the National Do Not Call Registry before delivery, and UK mobiles are checked against TPS and CTPS. It costs ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, and you can test 10 free leads first.",
          ],
          links: [
            { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
            { name: "UK B2B lead lists and TPS checks", path: "/b2b-data-uk" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to call 10 of them first?"
      ctaText="Tell us who you sell to. We build 10 verified leads to that brief for free, each with a direct mobile number and a work email, with US mobiles scrubbed against the Do Not Call Registry."
      related={[
        { name: "B2B telemarketing data", path: "/b2b-telemarketing-data" },
        { name: "Business contact vs landline number", path: "/direct-dial-vs-mobile" },
        { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
        { name: "Verified email accuracy", path: "/verified-email-accuracy" },
        { name: "Privacy policy", path: "/Privacy" },
      ]}
    />
  );
}
