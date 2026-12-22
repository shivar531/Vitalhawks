import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "How much does a SaaS contact list cost?",
    a: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. No seats, no subscription and no credits to manage: you pay for the list built to your criteria and you keep the file.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. We build 10 verified leads to your exact SaaS criteria for free. Run them through your own email verifier, check a few on LinkedIn, and decide for yourself before you pay anything.",
  },
  {
    q: "Which SaaS roles can you reach?",
    a: "Founders and co-founders, CEOs, VPs and Heads of Sales, VPs and Heads of Marketing, Heads of Growth and Demand Gen, CTOs and VP Engineering, product and RevOps leaders. SaaS buying rarely sits with one person — you tell us the seniority and function, and we build to it.",
  },
  {
    q: "Can you filter SaaS companies by stage, size or category?",
    a: "Yes. Every list is custom-built around your ICP — funding stage, headcount, revenue band, SaaS category (vertical, horizontal, fintech, martech, devtools, HR tech) and geography. We can deliver Series A fintech-SaaS founders in San Francisco, or marketing heads at 200+ employee SaaS firms nationwide, or whatever your target is.",
  },
  {
    q: "Do you provide direct mobile numbers?",
    a: "Yes. Direct mobile numbers plus verified work emails on every contact. SaaS inboxes are the most saturated in B2B — a direct line is often the only way to actually start a conversation.",
  },
  {
    q: "How fast can we get a list?",
    a: "Send us your brief and we research your list fresh for your order, not pulled from an old database. We deliver up to 2,000 contacts a day: 1,000 leads within a day, 5,000 in about 3 days and 10,000 in about 5 days.",
  },
  {
    q: "How accurate is the data?",
    a: "We give a 100% accuracy guarantee: every wrong number is replaced free within 48 hours. The free replacement covers every direct mobile number on paid plans. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
  },
  {
    q: "Is the data handled compliantly?",
    a: "US mobile numbers are scrubbed against the National Do Not Call Registry, we honor CCPA opt-out and deletion requests, and our practices are aligned with GDPR. See our Privacy Policy for full details.",
  },
];

export default function SaaSDatabase() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  useSeo({
    title: "SaaS Company Database | Verified Direct Mobiles",
    description:
      "Direct mobile numbers of SaaS founders, sales and marketing leaders in the US, UK and UAE, human-verified with work emails. 100% accuracy guarantee. From ₹24 a lead.",
    path: "/saas-companies-database",
  });

  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase">
          SaaS &amp; Software Company Contacts
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          SaaS company database,
          <br />
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
            built to your ICP.
          </span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          Do you know who signs at the SaaS companies you sell to, or only who evaluates? Direct mobile numbers and verified work emails of founders, sales, marketing and growth leaders at SaaS and software companies — filtered by funding stage, category, size and geography. Researched fresh and human-verified, up to 2,000 contacts delivered a day.
        </p>

        <div className="mt-8 max-w-2xl mx-auto text-left rounded-2xl border border-purple-400/30 bg-purple-500/5 p-5">
          <p className="text-xs tracking-[0.2em] text-purple-400 uppercase mb-2">Short answer</p>
          <p className="text-gray-300 leading-relaxed">
            VitalHawks builds custom lists of SaaS decision-makers, led by their direct mobile numbers, for sales teams selling into the US, UK and UAE. Every mobile number and work email is human-verified, with a 100% accuracy guarantee: every wrong number is replaced free on paid plans, and US mobiles are checked against the National Do Not Call Registry. It costs ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, and you can get 10 verified leads to your criteria free before you pay anything.
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/SampleList"
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition"
          >
            Get 10 free verified leads
          </Link>
          <Link to="/Pricing" className="text-sm text-purple-300 underline underline-offset-4">
            See pricing
          </Link>
        </div>
      </section>

      {/* The gap */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why SaaS decision-makers are hard to pin down
          </h2>
          <p className="text-gray-400 max-w-2xl mb-10">
            It sounds like SaaS teams are flat, fast and full of stakeholders, and the person who signs is not always the person who evaluates.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">The most saturated inbox in B2B</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                SaaS leaders get pitched by everyone selling to SaaS. Generic email lists land in a sea of identical outreach — a direct mobile is how you break through.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">Buying is a committee</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Founder, Head of Sales, RevOps, the champion who'll actually use it — SaaS deals touch several people. We build multi-stakeholder lists, not just one name per company.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">Titles move with the round</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                A "growth lead" at seed becomes a "VP Marketing" after Series A. Stale databases point at roles that have already changed — which is why every contact of ours is checked before delivery.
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
              <h3 className="font-semibold mb-4 text-purple-300">SaaS roles we cover</h3>
              <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
                <li>→ Founders, co-founders and CEOs</li>
                <li>→ VPs and Heads of Sales</li>
                <li>→ VPs and Heads of Marketing / Demand Gen</li>
                <li>→ Heads of Growth and RevOps</li>
                <li>→ CTOs, VP Engineering and product leaders</li>
                <li>→ Customer success and partnerships heads</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-purple-300">SaaS categories we cover</h3>
              <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
                <li>→ Vertical and horizontal SaaS</li>
                <li>→ Fintech, insurtech and payments SaaS</li>
                <li>→ Martech, sales tech and RevOps tools</li>
                <li>→ Developer tools and infrastructure</li>
                <li>→ HR tech, ed-tech and D2C enablement</li>
                <li>→ Early-stage to growth-stage, nationwide</li>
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
            targeted list of SaaS founders or sustained delivery across an entire category, the process is the same.
          </p>

          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">500–600</p>
              <p className="text-xs text-gray-500 mt-1">a day for a marketplace, 3 weeks straight</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">100%</p>
              <p className="text-xs text-gray-500 mt-1">accuracy guarantee — every wrong number replaced free</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">Up to 2,000</p>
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
        </div>
      </section>

      {/* Related lists */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">Related lists</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
            <li><Link to="/sales-head-database" className="text-purple-300 hover:underline">Sales head contact database</Link></li>
            <li><Link to="/it-company-database" className="text-purple-300 hover:underline">IT company database</Link></li>
            <li><Link to="/cio-database" className="text-purple-300 hover:underline">CIO contact database</Link></li>
            <li><Link to="/cybersecurity-companies-database" className="text-purple-300 hover:underline">Cybersecurity company database</Link></li>
            <li><Link to="/apollo-alternative" className="text-purple-300 hover:underline">Apollo alternative</Link></li>
            <li><Link to="/Pricing" className="text-purple-300 hover:underline">Pricing: from ₹24 a lead</Link></li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#0b0b12] to-[#0a0a10] p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(120,80,255,0.12),transparent_60%)]"></div>
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl font-light text-gray-200 leading-tight">
              Would it be a bad idea to see 10 SaaS decision-makers from your own target first?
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
