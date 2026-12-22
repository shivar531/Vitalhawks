import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

const faqs = [
  {
    q: "How much does a financial services contact list cost?",
    a: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. No seats, no annual contract — you pay for the list and keep the file.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. Tell us the roles and firm types you sell to and we build 10 verified leads to your criteria for free. Check them with your own email verifier and decide for yourself.",
  },
  {
    q: "Which financial services roles can you find?",
    a: "CFOs, finance directors, founders and co-founders, managing directors, heads of treasury, compliance heads, and partners — across lenders, fintechs, asset managers, insurance firms, M&A advisories, and accounting firms. You define the roles; we build the list around them.",
  },
  {
    q: "How accurate is the data?",
    a: "We give a 100% accuracy guarantee: every wrong number is replaced free within 48 hours. The free replacement covers every direct mobile number on paid plans. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
  },
  {
    q: "How fast is delivery?",
    a: "Up to 2,000 fresh contacts delivered a day: 1,000 leads within a day, 5,000 in about 3 days and 10,000 in about 5 days. Every list is researched fresh for your order. You tell us the roles, geography, and company profile — we deliver a clean, ready-to-use file.",
  },
  {
    q: "Do you provide direct mobile numbers, or just emails?",
    a: "Both. Direct mobile numbers plus verified work emails on every contact — so your team can call, email, and follow up by text without hitting gatekeepers.",
  },
  {
    q: "Is the data handled compliantly?",
    a: "Yes — US mobile numbers are scrubbed against the National Do Not Call Registry, we honor CCPA opt-out and deletion requests, and our practices are aligned with GDPR. See our Privacy Policy for details.",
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

export default function FinancialServices() {
  // FAQPage schema is rendered inline below (so it is in the prerendered HTML),
  // so faqs are not passed to useSeo to avoid a duplicate.
  useSeo({
    title: "Financial Services Database | Verified Direct Mobiles",
    description:
      "Direct mobile numbers of CFOs, founders and finance leaders at lenders, fintechs and insurers in the US, UK and UAE, human-verified with work emails. From ₹24 a lead, 10 free.",
    path: "/financial-services",
  });


  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase">
          Financial Services
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          B2B contact data for
          <br />
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
            financial services sales teams.
          </span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          How much of your finance pipeline is stuck because you can't get past the front desk? Direct mobile numbers and verified work emails of CFOs, founders, and
          finance leaders — at lenders, fintechs, asset managers, insurers, and advisory
          firms. Researched fresh, human-verified, up to 2,000 contacts delivered a day.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-purple-500/30 bg-purple-500/10 px-5 py-4 text-left">
          <p className="text-xs tracking-[0.2em] text-purple-300 uppercase mb-2">
            Short answer
          </p>
          <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
            VitalHawks builds custom financial services contact lists around the direct mobile numbers of decision-makers, for sales teams selling into the US, UK and UAE. You choose the roles and firm types; every mobile number and work email is human-verified, with a 100% accuracy guarantee: every wrong number is replaced free on paid plans, and US mobiles are checked against the National Do Not Call Registry. It costs ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts,
            and you can get 10 verified leads free first to test.
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/SampleList"
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition"
          >
            Get 10 free verified leads
          </Link>
          <Link
            to="/Pricing"
            className="px-6 py-3 rounded-lg border border-white/15 text-gray-200 text-sm font-medium hover:bg-white/5 transition"
          >
            See pricing
          </Link>
        </div>
      </section>

      {/* Pain points */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why selling into finance is hard
          </h2>
          <p className="text-gray-400 max-w-2xl mb-10">
            It seems like financial decision-makers are the most gatekept buyers in B2B, and the databases that claim to cover them age fastest.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">
                Gatekeepers everywhere
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Board lines and reception numbers get you screened out. Without
                a direct mobile, your team never actually speaks to the CFO.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">
                Stale databases
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Finance roles rotate fast. Generic databases are full of people
                who changed firms a year ago — your emails bounce and your
                calls hit strangers.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">
                Hours lost to research
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Your SDRs spend 2–3 hours a day hunting contact details instead
                of booking meetings — the most expensive research team you
                never meant to hire.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Case study proof */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-sm tracking-[0.2em] text-purple-400 uppercase mb-4">
            Depth in your industry
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6 max-w-2xl">
            Finance is one of our deepest verticals
          </h2>
          <p className="text-gray-400 max-w-2xl mb-8 leading-relaxed">
            In a single combined finance &amp; M&amp;A advisory project, our team
            processed over 4,500 contacts — de-duplicated at the person level,
            filtered for role relevance, and human-verified before delivery.
            We know where finance decision-makers sit, how their titles map
            across lenders, fintechs, and advisory firms, and how to build a list
            your team can call the same day.
          </p>

          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">4,500+</p>
              <p className="text-xs text-gray-500 mt-1">
                finance contacts processed in one project
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">100%</p>
              <p className="text-xs text-gray-500 mt-1">
                accuracy guarantee — every wrong number replaced free
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">Up to 2,000</p>
              <p className="text-xs text-gray-500 mt-1">fresh contacts delivered a day</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">100%</p>
              <p className="text-xs text-gray-500 mt-1">human-verified</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
            From brief to booked meetings in 3 steps
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs text-gray-500 tracking-widest mb-3">
                STEP 01
              </p>
              <h3 className="font-semibold mb-2">Tell us who you need</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Roles, firm types, geography, company size — for example, "CFOs
                at lenders with 100+ employees in New York and Texas."
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs text-gray-500 tracking-widest mb-3">
                STEP 02
              </p>
              <h3 className="font-semibold mb-2">We build and verify</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Our team researches and human-verifies every contact — direct
                mobile and work email, checked before it reaches you.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs text-gray-500 tracking-widest mb-3">
                STEP 03
              </p>
              <h3 className="font-semibold mb-2">
                Your team starts closing
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Up to 2,000 fresh, verified contacts a day — ready to plug into your
                CRM or outreach tool the same day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Roles you can target in financial services
          </h2>
          <p className="text-gray-400 max-w-2xl mb-8">
            Pick the titles that sign off on what you sell. Each contact comes
            with a direct mobile number and a verified work email.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { role: "CFOs and finance heads", note: "Budget owners for finance software, audit and advisory services." },
              { role: "Financial controllers", note: "Run reporting, close and accounts payable, and pick the tools for it." },
              { role: "Heads of lending", note: "Own loan products, credit operations and lending platforms." },
              { role: "Compliance and risk heads", note: "Buy KYC, AML, regulatory reporting and risk tools." },
              { role: "Founders and CEOs", note: "Make the call at fintechs, smaller lenders and advisory firms." },
              { role: "CIOs and CTOs", note: "Choose core banking, data and security vendors." },
            ].map((r) => (
              <li key={r.role} className="rounded-xl border border-white/10 bg-white/5 p-5">
                <p className="font-medium text-gray-200">{r.role}</p>
                <p className="mt-2 text-sm text-gray-400 leading-relaxed">{r.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
            Common questions
          </h2>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="group rounded-xl border border-white/10 bg-white/5"
              >
                <summary className="w-full flex items-center justify-between text-left px-5 py-4 cursor-pointer list-none">
                  <h3 className="font-medium text-base">{f.q}</h3>
                  <span className="text-purple-400 text-xl shrink-0 ml-4 group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#0b0b12] to-[#0a0a10] p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(120,80,255,0.12),transparent_60%)]"></div>
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl font-light text-gray-200 leading-tight">
              Would it be a bad idea to see 10 finance leaders from your own target first?
            </h2>
            <p className="mt-2 text-gray-400 text-base leading-relaxed">
              Tell us your target. We build 10 verified leads to it for free, so your team can call them and judge the data before you pay anything. From ₹24 a lead after that.
            </p>
          </div>
          <div className="relative z-10 mt-2 md:mt-0 shrink-0">
            <Link
              to="/SampleList"
              className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition"
            >
              Get 10 free verified leads
            </Link>
          </div>
        </div>
      </section>

      <RelatedGuides
        heading="Related lists"
        links={[
          { name: "CFO database", path: "/cfo-database" },
          { name: "CEO database", path: "/ceo-database" },
          { name: "Insurance contact data", path: "/insurance-contact-data" },
          { name: "Done-for-you lead lists", path: "/done-for-you-lead-lists" },
          { name: "Pricing", path: "/Pricing" },
        ]}
      />
    </div>
  );
}
