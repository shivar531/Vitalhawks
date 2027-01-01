import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "How much does a construction company contact list cost?",
    a: "$1.25 per verified lead on the 3,000-lead plan. It is a one-off purchase: no seats, no subscription, and you keep the file.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. Tell us the kind of contractors and the roles you want to reach and we build 10 verified leads to that exact brief for free. Dial the mobiles, check the emails with your own verifier and on LinkedIn, then decide.",
  },
  {
    q: "Which construction roles can you reach?",
    a: "Owners, presidents and founders, general managers and operations heads, project managers and superintendents, estimators and preconstruction heads, purchasing and procurement managers, and branch or regional heads. You define the seniority; we build to it.",
  },
  {
    q: "Can you filter by trade, project type and company size?",
    a: "Yes. Every list is built around your ICP: general contractors or specialty trades (electrical, HVAC, plumbing, roofing, concrete and others), commercial, residential or civil work, company size and location, down to state, city or region.",
  },
  {
    q: "Do you provide direct mobile numbers of contractors?",
    a: "Yes. Every lead is built around the decision-maker's direct mobile number, with a verified work email alongside. Contractors spend most of the day on job sites, so a direct mobile is usually the way to actually reach them.",
  },
  {
    q: "How accurate is the data?",
    a: "We guarantee 95% accuracy at delivery. Every contact is researched and checked by hand, not exported from a stale database. On paid plans, any direct mobile number that turns out to be wrong is replaced free.",
  },
  {
    q: "Can I cold call construction company mobiles in the US?",
    a: "US mobile numbers on our lists are checked against the National Do Not Call Registry before delivery. The rules for calling and texting mobiles still apply to how you contact them, so read our guide to B2B cold calling rules for mobiles in the US, and take legal advice for your own campaign.",
  },
  {
    q: "How fast can we get a list?",
    a: "Send us your brief and your custom-built, verified list is in your inbox within 48 hours.",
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

const compareRows = [
  {
    label: "What you get",
    bulk: "A fixed file of every contractor the seller has, often with the office line and a generic inbox (info@, office@)",
    custom: "Only the firms and roles you asked for, led by the decision-maker's direct mobile",
  },
  {
    label: "Who checks it",
    bulk: "Usually nobody after export; the age of the data is often unknown",
    custom: "Every mobile and work email checked by hand before delivery",
  },
  {
    label: "Filters",
    bulk: "Broad category (e.g. 'construction') and state",
    custom: "Trade, commercial vs residential vs civil, company size, city or region, and exact roles",
  },
  {
    label: "Price model",
    bulk: "Low flat price for a big file",
    custom: "$1.25 per verified lead on the 3,000-lead plan",
  },
  {
    label: "Wrong numbers",
    bulk: "Your problem",
    custom: "Wrong mobiles replaced free on paid plans",
  },
  {
    label: "Try before you buy",
    bulk: "Rarely more than a preview",
    custom: "10 verified leads built to your brief, free",
  },
];

const related = [
  { to: "/manufacturing-database", label: "Manufacturing database" },
  { to: "/real-estate-database", label: "Real estate database" },
  { to: "/procurement-head-database", label: "Procurement head database" },
  { to: "/ceo-database", label: "CEO database" },
  { to: "/b2b-mobile-number-list", label: "B2B mobile number list" },
  { to: "/b2b-cold-calling-mobile-rules", label: "US cold calling rules for mobiles" },
  { to: "/buy-b2b-lead-list", label: "Buy a B2B lead list" },
  { to: "/Pricing", label: "Pricing" },
];

export default function ConstructionDatabase() {
  useSeo({
    title: "Construction Company Database, Mobiles $1.25 | VitalHawks",
    description:
      "Direct mobiles of owners, project managers and estimators at US, UK and UAE construction firms, hand-verified with work emails. 10 free leads, $1.25 a lead.",
    path: "/construction-database",
  });

  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase">
          Construction &amp; Contractor Contacts
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          Construction company database for US, UK &amp; UAE,
          <br />
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
            led by direct mobiles.
          </span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          How often does a contractor read a cold email between site visits, and how often does the office pass your call on? Direct mobile numbers and verified work emails of owners, project managers, estimators and purchasing heads at general contractors and specialty trades, filtered by trade, project type, size and location. Verified by hand, in your inbox within 48 hours.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-purple-400/30 bg-purple-500/10 p-5 text-left">
          <p className="text-sm font-semibold text-purple-300 mb-1">Short answer</p>
          <p className="text-gray-300 text-sm leading-relaxed">
            VitalHawks builds custom lists of construction decision-makers
            (owners, general managers, project managers, estimators and
            purchasing heads) at general contractors, specialty trades and
            builders, led by their direct mobile numbers, for sales teams
            selling into the US, UK and UAE. Every mobile number and work email
            is checked by hand, with 95% accuracy at delivery. Wrong mobile
            numbers are replaced free on paid plans, and US mobiles are checked
            against the National Do Not Call Registry. It costs $1.25 per
            verified lead on the 3,000-lead plan, and you can get 10 verified
            leads built to your brief for free first.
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
            Why contractors are hard to reach from a generic list
          </h2>
          <p className="text-gray-400 max-w-2xl mb-10">
            It seems like construction is an industry where the people who
            decide are rarely at a desk, and most lists only give you the desk.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">On site, not in the inbox</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Owners and project managers move between job sites all day. An
                email waits until the evening, if it is read at all. A direct
                mobile reaches them where they are.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">The office line is a gatekeeper</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Many contractor listings carry only the main office number and
                an info@ inbox. You end up pitching whoever answers, not the
                person who signs off on the purchase.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">Small firms, mixed titles</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Most contractors are small, owner-run firms. The buyer might be
                the owner, the operations manager or the estimator, and the
                title differs firm to firm. We check who actually decides.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Roles + sub-sectors */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Who we help you reach</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-purple-300">Construction roles we cover</h3>
              <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
                <li>→ Owners, presidents and founders</li>
                <li>→ General managers and operations heads</li>
                <li>→ Project managers and superintendents</li>
                <li>→ Estimators and preconstruction heads</li>
                <li>→ Purchasing and procurement managers</li>
                <li>→ Branch and regional heads</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-purple-300">Firms we cover</h3>
              <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
                <li>→ General contractors and design-build firms</li>
                <li>→ Commercial and industrial builders</li>
                <li>→ Residential builders and remodelers</li>
                <li>→ Specialty trades: electrical, HVAC, plumbing, roofing, concrete</li>
                <li>→ Civil, infrastructure and site-work contractors</li>
                <li>→ Construction management firms</li>
              </ul>
              <p className="mt-4 text-gray-500 text-xs leading-relaxed">
                Selling to developers and property firms? See the{" "}
                <Link to="/real-estate-database" className="text-purple-300 underline">
                  real estate database
                </Link>
                . Selling to building-product makers? See the{" "}
                <Link to="/manufacturing-database" className="text-purple-300 underline">
                  manufacturing database
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What each lead includes */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6">What each lead includes</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-sm">
            {["Name", "Job title", "Company", "Direct mobile number", "Verified work email"].map((f) => (
              <li
                key={f}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-gray-300"
              >
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Bulk vs custom */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Bulk contractor email list vs a custom list
          </h2>
          <p className="text-gray-400 max-w-2xl mb-8">
            Cheap bulk files of construction companies are easy to find. Here
            is what changes when the list is built to your brief instead.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-gray-300">
                <tr>
                  <th className="px-4 py-3 font-medium"></th>
                  <th className="px-4 py-3 font-medium">Bulk contractor list</th>
                  <th className="px-4 py-3 font-medium text-purple-300">VitalHawks custom list</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.label} className="border-t border-white/10 align-top">
                    <td className="px-4 py-3 font-medium text-gray-200">{r.label}</td>
                    <td className="px-4 py-3 text-gray-400">{r.bulk}</td>
                    <td className="px-4 py-3 text-gray-300">{r.custom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-gray-400 text-sm max-w-3xl leading-relaxed">
            Whichever seller you pick, test before you pay: ask for a free
            sample built to your own criteria, dial a few of the mobiles, run
            the emails through your own verifier and check the people on
            LinkedIn. Calling US mobiles? Read our{" "}
            <Link to="/b2b-cold-calling-mobile-rules" className="text-purple-300 underline">
              guide to US cold calling rules for mobiles
            </Link>{" "}
            first.
          </p>
        </div>
      </section>

      {/* Proof */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-sm tracking-[0.2em] text-purple-400 uppercase mb-4">Built for scale</p>
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6 max-w-3xl">
            500–600 verified contacts a day. Every day. For three weeks.
          </h2>
          <p className="text-gray-400 max-w-3xl mb-8 leading-relaxed">
            When a leading marketplace needed verified contacts delivered
            continuously, at volume, we delivered 500–600 hand-verified contacts
            every working day for three consecutive weeks, with no drop in
            accuracy from day one to day twenty-one. Whether you need one
            targeted list of contractors in one state or steady delivery across
            the sector, the process is the same.
          </p>

          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">95%</p>
              <p className="text-xs text-gray-500 mt-1">accuracy at delivery, wrong mobiles replaced free</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">48 hours</p>
              <p className="text-xs text-gray-500 mt-1">brief to delivery</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">$1.25</p>
              <p className="text-xs text-gray-500 mt-1">per verified lead, 3,000-lead plan</p>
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
              Would it be a bad idea to call 10 contractors from your own target first?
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
