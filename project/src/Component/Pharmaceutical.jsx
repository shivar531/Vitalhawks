import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "How much does a pharma contact list cost?",
    a: "$1.25 per verified lead on the 3,000-lead plan. It is a one-off purchase: no seats, no subscription, and you keep the file.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. Tell us the pharma companies and roles you want to reach and we build 10 verified leads to that exact brief for free. Dial the mobiles, check the emails with your own verifier and on LinkedIn, then decide.",
  },
  {
    q: "Which pharma roles can you reach?",
    a: "R&D and formulation heads, quality heads, QA/QC managers, regulatory affairs heads, plant and production heads, procurement heads, and founders or managing directors. We build to the roles you name — including technical decision-makers who rarely sit in generic databases.",
  },
  {
    q: "Which pharma sub-sectors do you cover?",
    a: "Formulations and generics, APIs and intermediates, contract manufacturers (CDMO/CMO), nutraceuticals, herbal and supplement manufacturing, plus pharma packaging and machinery suppliers — including smaller plants and contract sites across the US, UK and UAE.",
  },
  {
    q: "Do you provide direct mobile numbers?",
    a: "Yes. Direct mobile numbers plus verified work emails on every contact. Pharma R&D and quality leaders are reachable on mobile, not through a plant switchboard or a generic info@ inbox.",
  },
  {
    q: "How fast can we get a list?",
    a: "Send us your brief and your custom-built, verified list is in your inbox within 48 hours — typically 500–600 verified contacts per day of delivery, sustained across multi-week projects when you need volume.",
  },
  {
    q: "How accurate is the data?",
    a: "We guarantee 95% accuracy at delivery. Every contact is researched and checked by hand, not exported from a stale database. On paid plans, any direct mobile number that turns out to be wrong is replaced free. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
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

const related = [
  { to: "/healthcare-database", label: "Healthcare database" },
  { to: "/manufacturing-database", label: "Manufacturing database" },
  { to: "/procurement-head-database", label: "Procurement head database" },
  { to: "/ceo-database", label: "CEO database" },
  { to: "/buy-b2b-lead-list", label: "Buy a B2B lead list" },
  { to: "/b2b-lead-list-pricing", label: "B2B lead list pricing" },
  { to: "/Pricing", label: "Pricing" },
];

export default function Pharmaceutical() {
  useSeo({
    title: "Pharma Database | Direct Mobiles of R&D, QA & Plant Heads",
    description:
      "Direct mobile numbers of R&D, QA/QC, regulatory and plant heads at US, UK and UAE pharma companies, hand-verified with work emails. 10 free leads, then $1.25 a lead.",
    path: "/pharmaceutical-database",
  });


  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase">
          Pharmaceuticals
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          Pharmaceutical company database
          <br />
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
            for US, UK &amp; UAE.
          </span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          Is your pharma pipeline stalling at the technical heads who never answer a cold email? Direct mobile numbers and verified work emails of R&amp;D heads,
          QA and QC leaders, regulatory affairs heads, and plant leaders at
          pharma companies. Verified by hand, in your inbox within 48
          hours.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-purple-400/30 bg-purple-500/10 p-5 text-left">
          <p className="text-sm font-semibold text-purple-300 mb-1">Short answer</p>
          <p className="text-gray-300 text-sm leading-relaxed">
            VitalHawks builds custom lists of pharma decision-makers (R&amp;D
            and formulation heads, QA/QC and regulatory heads, plant heads and
            founders) at formulation, API, CDMO and nutraceutical companies,
            led by their direct mobile numbers, for sales teams selling into
            the US, UK and UAE. Every mobile number and work email is checked
            by hand, with 95% accuracy at delivery. Wrong mobile numbers are
            replaced free on paid plans, and US mobiles are checked against the
            National Do Not Call Registry. It costs $1.25 per verified lead on
            the 3,000-lead plan, and you can get 10 verified leads built to
            your brief for free first.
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
            className="px-6 py-3 rounded-lg border border-white/20 text-sm font-medium text-gray-200 hover:bg-white/5 transition"
          >
            See pricing
          </Link>
        </div>
      </section>

      {/* The gap */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why pharma decision-makers are hard to reach
          </h2>
          <p className="text-gray-400 max-w-2xl mb-10">
            It seems like pharma buying decisions run through technical gatekeepers, and those are exactly the people missing from off-the-shelf databases.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">
                The decision sits with QA and regulatory
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                A new supplier, excipient or machine has to clear QA/QC and
                regulatory affairs before purchasing will sign. Those heads
                rarely keep a public profile, so scraped databases miss the
                people who actually approve you.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">
                R&amp;D heads don&apos;t answer the board line
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Formulation and R&amp;D leaders work in the lab, and calls to a
                plant board line or a generic info@ inbox seldom reach them.
                Their direct mobile number is what gets you a conversation.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">
                CDMOs and contract sites are hard to map
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Contract manufacturers and individual plant sites often sit
                under a parent brand, so global tools list the head office and
                skip the site head. We research each site by hand, for the US,
                UK or UAE market you sell into.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
            Who we help you reach
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-purple-300">
                Decision-maker roles
              </h3>
              <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
                <li>→ R&amp;D and formulation development heads</li>
                <li>→ Quality heads, QA and QC managers</li>
                <li>→ Regulatory affairs heads</li>
                <li>→ Plant heads and production heads</li>
                <li>→ Procurement and purchase heads</li>
                <li>→ Founders and managing directors</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-purple-300">
                Sub-sectors we know
              </h3>
              <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
                <li>→ Formulations and generics</li>
                <li>→ APIs and intermediates</li>
                <li>→ Contract manufacturing (CDMO/CMO)</li>
                <li>→ Nutraceuticals and supplements</li>
                <li>→ Herbal and botanical products</li>
                <li>→ Packaging and pharma machinery suppliers</li>
              </ul>
              <p className="mt-4 text-gray-500 text-xs leading-relaxed">
                Selling to hospitals and clinics instead? See the{" "}
                <Link to="/healthcare-database" className="text-purple-300 underline">
                  healthcare database
                </Link>
                . Selling to buying teams? See the{" "}
                <Link to="/procurement-head-database" className="text-purple-300 underline">
                  procurement head database
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-sm tracking-[0.2em] text-purple-400 uppercase mb-4">
            Built for scale
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6 max-w-3xl">
            500–600 verified contacts a day. Every day. For three weeks.
          </h2>
          <p className="text-gray-400 max-w-3xl mb-8 leading-relaxed">
            When a leading marketplace needed verified contacts delivered
            continuously, at volume, we delivered 500–600 hand-verified contacts
            every working day for three consecutive weeks — with no drop in
            accuracy from day one to day twenty-one. Whether you need one
            targeted list of R&amp;D heads or sustained delivery across the
            whole pharma vertical, the process is the same.
          </p>

          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">500–600</p>
              <p className="text-xs text-gray-500 mt-1">
                verified contacts per day
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">95%</p>
              <p className="text-xs text-gray-500 mt-1">
                accuracy at delivery — wrong mobiles replaced free
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">
                48 hours
              </p>
              <p className="text-xs text-gray-500 mt-1">
                brief to delivery
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">Human</p>
              <p className="text-xs text-gray-500 mt-1">
                verified, every batch
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
            Common questions
          </h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-white/10 bg-white/5"
              >
                <summary className="w-full flex items-center justify-between text-left px-5 py-4 cursor-pointer list-none">
                  <span className="font-medium">{f.q}</span>
                  <span className="text-purple-400 text-xl shrink-0 ml-4 group-open:rotate-45 transition">
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">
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

      {/* Related lists */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
            Related lists
          </h2>
          <div className="flex flex-wrap gap-3">
            {related.map((r) => (
              <Link
                key={r.to}
                to={r.to}
                className="px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-sm text-gray-300 hover:text-white hover:border-purple-400/50 transition"
              >
                {r.label}
              </Link>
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
              Would it be a bad idea to see 10 pharma R&amp;D and quality heads first?
            </h2>
            <p className="mt-2 text-gray-400 text-base leading-relaxed">
              Tell us your target. We build 10 verified leads to it for free, so your team can call them and judge the data before you pay anything.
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
    </div>
  );
}
