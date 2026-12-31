import React from "react";
import WhoDecides from "./WhoDecides";
import WhenToCall from "./WhenToCall";
import FirstMinute from "./FirstMinute";
import SixLayerTag from "./SixLayerTag";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

const faqs = [
  {
    q: "Which cybersecurity roles can you reach?",
    a: "CISOs, VPs and Heads of Security, Heads of Information Security, security architects and SOC leads, DPOs and compliance heads, plus founders and CEOs of security vendors and MSSPs. On the buyer side we also reach the IT and risk leaders who own the security budget. You define the seniority; we build to it.",
  },
  {
    q: "Can you target both security vendors and security buyers?",
    a: "Yes. If you sell to cybersecurity companies, we build lists of decision-makers at security vendors, MSSPs and product firms. If you sell security products, we build lists of CISOs and security-buying leaders across enterprises, BFSI, IT and regulated industries. Same process, different brief.",
  },
  {
    q: "Do you provide direct mobile numbers?",
    a: "Yes. Direct mobile numbers plus verified work emails on every contact. Security leaders are among the most gatekept and cold-outreach-wary buyers in B2B — a verified direct line is how you actually reach them.",
  },
  {
    q: "How fast can we get a list?",
    a: "Send us your brief and we research your list fresh for your order, not pulled from an old database. We deliver up to 2,000 contacts a day: 1,000 leads within a day, 5,000 in about 3 days and 10,000 in about 5 days.",
  },
  {
    q: "How accurate is the data?",
    a: "Every contact is built on our own research platform and verified by our team before it reaches you — not exported from a stale database. We give a 100% accuracy guarantee: every wrong number is replaced free within 48 hours.",
  },
  {
    q: "Is the data handled compliantly?",
    a: "US mobile numbers are scrubbed against the National Do Not Call Registry, we honor CCPA opt-out and deletion requests, and our practices are aligned with GDPR. See our Privacy Policy for full details.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function CybersecurityDatabase() {
  useSeo({
    title: "Cybersecurity Company Database | Verified CISO & Security Contacts | VitalHawks",
    description:
      "Verified contact lists across the cybersecurity space — direct mobile numbers and work emails of CISOs, security heads and decision-makers at security vendors and enterprises. 100% accuracy guarantee, 2,000 contacts a day.",
    path: "/cybersecurity-companies-database",
  });

  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          Cybersecurity &amp; InfoSec Contacts
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          Cybersecurity database,
          <br />
          <span className="">
            for India, US, UK & UAE, built to your ICP.
          </span>
        </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
          What happens when your cold email reaches someone whose job is spotting suspicious messages? Direct mobile numbers and verified work emails of CISOs, security heads and decision-makers — at security vendors and at the enterprises that buy security. Filtered by role, industry and geography, verified by our team, up to 2,000 fresh contacts delivered a day.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-sm leading-relaxed">
            VitalHawks builds custom lists of decision-makers at cybersecurity companies (founders, CEOs, heads of sales, partnerships and product), led by their direct
            mobile numbers with work emails alongside, for sales teams selling
            into India, the US, UK and UAE. Every mobile number and work email is
            verified by our team, with a 100% accuracy guarantee: every wrong
            number is replaced free on paid plans, and US mobiles are checked
            against the National Do Not Call Registry. It costs ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, and you can get 10 verified
            leads built to your brief for free first.
          </p>
        </div>

        <div className="mt-10 flex items-center justify-center">
          <Link
            to="/SampleList"
            className="px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
          >
            Get 10 free verified leads
          </Link>
        </div>
      </section>

      <WhoDecides
        layout="rows"
        title={"Who has the final word on security?"}
        intro={"The CISO recommends. Others often have to agree. It helps to know them before the first meeting."}
        cases={[
          ["Bank or listed company", "Call the CISO", "Risk and audit teams will review what the CISO selects.", "/cio-database", "See our CIO and IT head database"],
          ["Mid-sized company without a CISO", "Call the CIO or IT head", "Security is one of many things on their list, so make it simple."],
          ["Software company", "Call the CTO", "Their customers ask for security proof before they sign."],
          ["You sell to security vendors", "Call the founder, sales head or channel head", "They look for partners, customers and trained people.", "/sales-head-database", "See our sales head database"],
        ]}
      />

      {/* The gap */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why security leaders are the hardest buyers to reach
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            It seems like the people who spend their careers flagging suspicious outreach are, unsurprisingly, the hardest to cold-email.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">Private by habit</h3>
              <p className="text-soft text-sm leading-relaxed">
                Security leaders guard their contact details more carefully than anyone. An email found online often goes to a shared inbox. A verified direct mobile number goes to one person.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">The title is a moving target</h3>
              <p className="text-soft text-sm leading-relaxed">
                CISO, VP Security, Head of InfoSec, or an IT head who quietly owns security — the label varies by company size and sector, and generic databases guess wrong.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">Vendor or buyer — very different lists</h3>
              <p className="text-soft text-sm leading-relaxed">
                Selling to security companies and selling security to enterprises need completely different targeting. We build each to a precise brief instead of one blurred list.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FirstMinute
        layout="list"
        title={"How do you speak to someone trained to be suspicious?"}
        intro={"Say who you are and why you are calling. Then ask, and leave the scare stories out."}
        questions={[
          ["“What would hurt your company the most to lose?”", "It starts with their business, not with your product."],
          ["“Where do you still depend on a person noticing something?”", "This is often the gap that worries them."],
          ["“If that person misses it, how long before you would know?”", "Let the silence do the work."],
        ]}
      />

      <WhenToCall
        layout="table"
        title={"When will a CISO take your call?"}
        intro={"Security budgets move after an event. Know which one, and you have a reason to call that is not fear."}
        heads={["What is happening", "What the security team needs", "What your team can ask"]}
        rows={[
          ["A company in their industry was attacked", "An answer for the board.", "“Has your board asked if the same could happen to you?”"],
          ["A certification or audit is due", "Proof that the controls work.", "“Which control is the hardest to show proof for?”"],
          ["A new CISO has joined", "A clear view of what they have inherited.", "“What surprised you most in your first 90 days?”"],
          ["A security tool is up for renewal", "A reason to keep it or replace it.", "“What does this tool still not catch?”"],
        ]}
      />

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Security roles and companies we cover</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">Security roles we cover</h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">CISOs and Chief Information Security Officers</li>
                <li className="tick">VPs and Heads of Security / InfoSec</li>
                <li className="tick">Security architects and SOC leads</li>
                <li className="tick">DPOs, risk and compliance heads</li>
                <li className="tick">IT heads who own the security budget</li>
                <li className="tick">Founders and CEOs of security vendors and MSSPs</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">Where we find them</h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Cybersecurity product vendors and MSSPs</li>
                <li className="tick">BFSI, fintech and payments</li>
                <li className="tick">IT services and SaaS companies</li>
                <li className="tick">Healthcare, pharma and regulated industries</li>
                <li className="tick">Large enterprises and manufacturers</li>
                <li className="tick">Mid-sized firms beyond the major cities</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-8 max-w-3xl">How soon can your team start calling security leaders?</h2>
          <p className="text-soft max-w-3xl mb-8 text-lg leading-relaxed">We usually deliver 2,000 contacts in 24 hours. Every one is verified by our team first.</p>

          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">100%</p>
              <p className="text-xs text-mute mt-1">accuracy guarantee — every wrong number replaced free</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">6 layers</p>
              <p className="text-xs text-mute mt-1">of verification before delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Cybersecurity database: your questions answered</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-line bg-surface"
              >
                <summary className="w-full flex items-center justify-between text-left px-5 py-4 cursor-pointer list-none">
                  <span className="font-medium">{f.q}</span>
                  <span className="text-accent text-xl shrink-0 ml-4 group-open:rotate-45 transition">
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-soft text-sm leading-relaxed">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-line on-plum bg-plum p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">Which security leader would you call today?</h2>
            <p className="mt-2 text-soft text-base leading-relaxed">
              Tell us your target. We build 10 verified leads to it for free, so your team can call them and judge the data before you pay anything.
            </p>
          </div>
          <div className="relative z-10 mt-2 md:mt-0 shrink-0">
            <Link
              to="/SampleList"
              className="inline-block px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
            >
              Get 10 free verified leads
            </Link>
          </div>
        </div>
      </section>
      <RelatedGuides
        heading="Related lists"
        links={[
          { name: "CIO database", path: "/cio-database" },
          { name: "IT services company database", path: "/it-company-database" },
          { name: "SaaS company database", path: "/saas-companies-database" },
          { name: "Sales head database", path: "/sales-head-database" },
          { name: "Pricing", path: "/Pricing" },
        ]}
      />
    </div>
  );
}
