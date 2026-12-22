import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "How much does a sales head contact list cost?",
    a: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. No seats, no credits and no annual contract: you pay per verified lead and keep the file.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. Send us your ICP and we build 10 verified sales-leader leads to it for free. Run them through your own email verifier, check a few on LinkedIn, and decide for yourself.",
  },
  {
    q: "Which sales roles can you reach?",
    a: "Sales heads, VPs of Sales, CROs, national and regional sales managers, sales and business-development directors, and founders who own the sales number. You define the seniority; we build to it.",
  },
  {
    q: "Can you filter sales leaders by industry and company size?",
    a: "Yes. Every list is custom-built around your ICP — industry, company size, revenue band, and geography. We can deliver sales heads at 200+ employee IT firms in Dallas, or BD heads at manufacturers in Michigan, or whatever your target is.",
  },
  {
    q: "Do you provide direct mobile numbers?",
    a: "Yes. Direct mobile numbers plus verified work emails on every contact. Sales leaders screen cold email ruthlessly — a direct mobile is usually the only channel that gets through.",
  },
  {
    q: "How fast can we get a list?",
    a: "Send us your brief and we deliver up to 2,000 fresh contacts a day: 1,000 leads within a day, 5,000 in about 3 days and 10,000 in about 5 days. Every contact is researched fresh for your order, not pulled from an old database.",
  },
  {
    q: "How accurate is the data?",
    a: "Every list comes with a 100% accuracy guarantee: on paid plans, every wrong direct mobile number is replaced free within 48 hours. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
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
  { to: "/saas-companies-database", label: "SaaS company database" },
  { to: "/ceo-database", label: "CEO & founder contacts" },
  { to: "/cmo-database", label: "CMO & marketing head contacts" },
  { to: "/it-company-database", label: "IT company database" },
  { to: "/done-for-you-lead-lists", label: "Done-for-you lead lists" },
  { to: "/apollo-alternative", label: "Apollo alternative" },
  { to: "/Pricing", label: "Pricing" },
];

export default function SalesHeadDatabase() {
  // FAQPage schema is rendered inline below (not via useSeo) so it is in the prerendered HTML.
  useSeo({
    title: "Sales Head Database | Direct Mobiles of VPs of Sales & CROs",
    description:
      "Direct mobile numbers of sales heads, VPs of Sales and CROs in the US, UK and UAE, human-verified with work emails. US mobiles DNC-checked. From ₹24 a lead.",
    path: "/sales-head-database",
  });

  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase">
          Sales Head & VP Sales Contacts
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          Sales head database for US, UK & UAE teams,
          <br />
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
            built to your ICP.
          </span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          What does a sales leader do with a generic cold email? The same thing your team does with one. Direct mobile numbers and verified work emails of sales heads, VPs of Sales, and CROs across the companies you target — filtered by industry, company size, and geography. Human-verified, with up to 2,000 fresh contacts delivered a day.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-purple-500/30 bg-purple-500/10 p-5 text-left">
          <p className="text-xs tracking-[0.2em] text-purple-300 uppercase mb-2">Short answer</p>
          <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
            VitalHawks builds custom lists of sales heads, VPs of Sales and CROs, led by their direct mobile numbers, for teams selling into the US, UK and UAE. Every mobile number and work email is human-verified, backed by a 100% accuracy guarantee: every wrong mobile number is replaced free within 48 hours on paid plans, and US mobiles are checked against the National Do Not Call Registry. It costs ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. Get 10 free verified leads built to your ICP first and judge them yourself.
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/SampleList"
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition"
          >
            Get 10 free verified leads
          </Link>
          <Link to="/Pricing" className="text-sm text-purple-300 hover:text-white underline underline-offset-4">
            See pricing
          </Link>
        </div>
      </section>

      {/* The gap */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why sales leaders are the hardest buyers to cold-pitch
          </h2>
          <p className="text-gray-400 max-w-2xl mb-10">
            It seems like sales leaders run the exact playbook you are using, so they spot generic outreach the moment it lands.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">They screen harder than anyone</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Sales leaders live and breathe outbound. They recognise a templated cold email instantly, and it goes straight to trash.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">Title inflation</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                VP Sales, Sales Head, CRO, National Sales Manager, Sales Director — generic databases blur seniority and you pitch the wrong level.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">High mobility</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Sales leadership moves for the next quota and the next title. Six-month-old data is calling people who have already left — which is why every contact of ours is checked before delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Who we help you reach</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-purple-300">Sales roles we cover</h3>
              <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
                <li>→ VPs of Sales and Sales Heads</li>
                <li>→ Chief Revenue Officers (CROs)</li>
                <li>→ National and regional sales managers</li>
                <li>→ Sales and business-development directors</li>
                <li>→ Inside sales and channel sales heads</li>
                <li>→ Founders who own the sales number</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-purple-300">Where we find them</h3>
              <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
                <li>→ SaaS, technology and IT services</li>
                <li>→ Manufacturing and industrial</li>
                <li>→ BFSI, fintech and financial services</li>
                <li>→ Healthcare and pharma</li>
                <li>→ Real estate and infrastructure</li>
                <li>→ Mid-sized companies beyond the major cities</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-sm tracking-[0.2em] text-purple-400 uppercase mb-4">Built for scale</p>
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6 max-w-3xl">
            Built for volume: up to 2,000 fresh contacts a day.
          </h2>
          <p className="text-gray-400 max-w-3xl mb-8 leading-relaxed">
            When a leading marketplace needed verified contacts delivered
            continuously, at volume, we delivered 500–600 human-verified contacts
            every working day for three consecutive weeks — with no drop in
            accuracy from day one to day twenty-one. Whether you need one
            targeted list of sales leaders or sustained delivery across an entire industry, the process is the same.
          </p>

          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">500–600</p>
              <p className="text-xs text-gray-500 mt-1">a day for a marketplace, 3 weeks straight</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">100%</p>
              <p className="text-xs text-gray-500 mt-1">accuracy guarantee — wrong mobiles replaced free</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">2,000</p>
              <p className="text-xs text-gray-500 mt-1">fresh contacts delivered a day</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">Human</p>
              <p className="text-xs text-gray-500 mt-1">verified, every batch</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Common questions</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-xl border border-white/10 bg-white/5">
                <summary className="w-full flex items-center justify-between text-left px-5 py-4 cursor-pointer list-none">
                  <span className="font-medium">{f.q}</span>
                  <span className="text-purple-400 text-xl shrink-0 ml-4 group-open:rotate-45 transition">+</span>
                </summary>
                <p className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">{f.a}</p>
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">Related lists</h2>
          <ul className="flex flex-wrap gap-3">
            {related.map((r) => (
              <li key={r.to}>
                <Link
                  to={r.to}
                  className="inline-block px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-sm text-gray-300 hover:text-white hover:border-purple-400/50 transition"
                >
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#0b0b12] to-[#0a0a10] p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(120,80,255,0.12),transparent_60%)]"></div>
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl font-light text-gray-200 leading-tight">
              Would it be a bad idea to see 10 sales leaders from your own target list first?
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
