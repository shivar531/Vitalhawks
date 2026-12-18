import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "What is in an IT services company list from VitalHawks?",
    a: "Direct mobile numbers of the decision-makers you name, with verified work emails alongside, at IT services firms, managed service providers (MSPs), system integrators and IT consulting companies in the US, UK and UAE. Every contact is built to your criteria and checked by hand before delivery, with 95% accuracy at delivery.",
  },
  {
    q: "Which IT roles can you reach?",
    a: "Founders and managing directors, CTOs and heads of delivery, IT heads, practice and service-line heads, heads of alliances and partnerships, and procurement and vendor management heads. We build to the roles and seniority you need. For CIOs inside non-tech companies see our CIO database; for SaaS and cybersecurity companies see those pages.",
  },
  {
    q: "Which kinds of IT companies do you cover?",
    a: "IT services and consulting firms, managed service providers (MSPs), system integrators and value-added resellers, cloud and infrastructure services firms, and technology staffing companies - from the big names to the mid-sized firms most tools overlook.",
  },
  {
    q: "Can you filter IT companies by size, location or service?",
    a: "Yes. Every list is custom-built around your ICP - company type (MSP, system integrator, IT consultancy, cloud services), headcount, revenue band and geography. We can deliver owners of 20-200 employee MSPs in Texas, heads of delivery at system integrators in London, or managing directors of IT services firms in Dubai - whatever your target is in the US, UK or UAE.",
  },
  {
    q: "How much does an IT company list cost?",
    a: "$1.25 per verified lead on the 3,000-lead plan. No seats, no subscription and no credits - you pay once and keep the file.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. We build 10 verified leads to your exact criteria for free. Call a few of the mobile numbers, run the emails through your own verifier and judge for yourself before you pay anything.",
  },
  {
    q: "Do you provide direct mobile numbers?",
    a: "Yes. VitalHawks is built around direct mobile numbers of decision-makers, with verified work emails alongside - which matters most with technology buyers, whose inboxes are saturated and whose gatekeepers are efficient.",
  },
  {
    q: "How fast can we get a list?",
    a: "Send us your brief and your custom-built, verified list is in your inbox within 48 hours — typically 500–600 verified contacts per day of delivery, sustained across multi-week projects when you need volume.",
  },
  {
    q: "How accurate is the data?",
    a: "We guarantee 95% accuracy at delivery. On paid plans, any direct mobile number that turns out to be wrong is replaced free. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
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
  { to: "/cybersecurity-companies-database", label: "Cybersecurity company database" },
  { to: "/cio-database", label: "CIO database" },
  { to: "/sales-head-database", label: "Sales head database" },
  { to: "/done-for-you-lead-lists", label: "Done-for-you lead lists" },
  { to: "/apollo-alternative", label: "Apollo alternative" },
  { to: "/Pricing", label: "Pricing" },
];

export default function ITCompanies() {
  useSeo({
    title: "IT Services Company Database | Direct Mobiles of Decision-Makers at $1.25",
    description:
      "Direct mobile numbers and verified work emails of decision-makers at IT services firms, MSPs and system integrators in the US, UK and UAE. Hand-verified, $1.25 per lead. Get 10 free leads.",
    path: "/it-company-database",
  });


  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase">
          IT & Technology
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          IT services company database
          <br />
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
            for US, UK & UAE sales teams.
          </span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          How many CTOs and delivery heads did your team actually reach last
          month, and how many emails went unread?
        </p>

        <div className="mt-8 max-w-3xl mx-auto rounded-2xl border border-purple-500/30 bg-white/5 p-5 sm:p-6 text-left">
          <p className="text-xs tracking-[0.2em] text-purple-400 uppercase mb-2">
            Short answer
          </p>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
            VitalHawks builds custom lists of decision-makers at IT services
            firms, MSPs, system integrators and IT consultancies in the US, UK
            and UAE, led by their direct mobile numbers with verified work
            emails alongside. Every contact is checked by hand, with 95% accuracy at delivery, at $1.25 per verified lead on the 3,000-lead plan. Wrong mobile numbers are replaced free on paid plans, and US mobiles are checked against the National Do Not Call Registry. Start with 10 free verified leads built to your criteria and
            judge them yourself.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/SampleList"
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition"
          >
            Get 10 free verified leads
          </Link>
          <Link
            to="/Pricing"
            className="px-6 py-3 rounded-lg border border-white/20 text-gray-200 text-sm font-medium hover:bg-white/5 transition"
          >
            See pricing
          </Link>
        </div>
      </section>

      {/* The gap */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why tech decision-makers are hard to reach
          </h2>
          <p className="text-gray-400 max-w-2xl mb-10">
            It sounds like technology leaders are the most marketed-to people in B2B. Reaching them takes a real number, not another email into a full inbox.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">
                Everyone has their email
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                A CTO's inbox receives dozens of pitches a day. A direct mobile
                number is the difference between being deleted and being
                answered.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">
                Titles change every quarter
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Tech teams restructure constantly. Databases go stale fast — the
                VP you're calling moved on two quarters ago.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">
                Beyond the big names
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                The big tech names are well covered by every tool. The
                mid-sized IT firms most databases overlook are
                where we do the work.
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
                <li>→ Founders and managing directors</li>
                <li>→ CTOs and heads of delivery</li>
                <li>→ IT heads and practice / service-line heads</li>
                <li>→ Heads of alliances and partnerships</li>
                <li>→ Procurement and vendor management heads</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-purple-300">
                Sub-sectors we know
              </h3>
              <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
                <li>→ IT services and consulting firms</li>
                <li>→ Managed service providers (MSPs)</li>
                <li>→ System integrators and value-added resellers</li>
                <li>→ Cloud and infrastructure services firms</li>
                <li>→ Technology staffing companies</li>
              </ul>
              <p className="mt-4 text-gray-500 text-xs leading-relaxed">
                Selling to SaaS or security companies? See the{" "}
                <Link to="/saas-companies-database" className="text-purple-300 underline">SaaS company database</Link>{" "}
                and{" "}
                <Link to="/cybersecurity-companies-database" className="text-purple-300 underline">cybersecurity company database</Link>.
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
            targeted list of CTOs or sustained delivery across the whole
            technology vertical, the process is the same.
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-semibold mb-6">Related lists</h2>
          <div className="flex flex-wrap gap-3">
            {related.map((r) => (
              <Link
                key={r.to}
                to={r.to}
                className="px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-sm text-gray-300 hover:border-purple-400/50 transition"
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
              Would it be a bad idea to see 10 IT services decision-makers from your own target first?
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
