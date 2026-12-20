import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

const faqs = [
  {
    q: "Which HR roles can you reach?",
    a: "CHROs and HR heads, HR directors and VPs, talent acquisition and recruitment heads, L&D heads, compensation and benefits heads, and HR business partners. You define the seniority; we build to it.",
  },
  {
    q: "Which HR title should I target?",
    a: "At small companies, the founder, office manager or HR manager. At mid-size companies, the Head of People, HR director or talent acquisition head. At large companies, the CHRO signs off while talent acquisition, L&D, compensation and benefits and HRIS heads run the evaluation. In the UK, 'People Director' is a common top title. Not sure which level buys? Split your free 10 leads across two titles and see which one picks up.",
  },
  {
    q: "Can you filter HR leaders by industry and company size?",
    a: "Yes. Every list is custom-built around your ICP — industry, company size, and geography. We can deliver HR heads at 500+ employee IT firms, or talent heads across manufacturing in a specific state, depending on your target.",
  },
  {
    q: "Do you provide direct mobile numbers?",
    a: "Yes. Direct mobile numbers plus verified work emails on every contact. HR leaders receive more vendor email than almost anyone — a direct number is how you get an actual conversation.",
  },
  {
    q: "How fast can we get a list?",
    a: "Send us your brief and your custom-built, verified list is in your inbox within 48 hours — typically 500–600 verified contacts per day of delivery, sustained across multi-week projects when you need volume.",
  },
  {
    q: "How accurate is the data?",
    a: "Every contact is built on our own research platform and verified by hand before it reaches you — not exported from a stale database. We guarantee 95% accuracy: if more than 5% of your list is wrong, we replace those contacts free.",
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

export default function HRDatabase() {
  useSeo({
    title: "HR Director Database | CHRO & HR Head Contacts | VitalHawks",
    description:
      "Verified HR contact lists — direct mobile numbers and work emails of CHROs, HR directors and talent heads at the companies you target. 95% accuracy, fast delivery.",
    path: "/hr-director-database",
  });


  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase">
          HR Leadership Contacts
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          HR director database,
          <br />
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
            for US, UK & UAE, built to your ICP.
          </span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          How many of the HR leaders on your last list had already moved on? Direct mobile numbers and verified work emails of CHROs, HR directors, and talent acquisition heads — filtered by industry, company size, and geography. Verified by hand, in your inbox within 48 hours.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-purple-400/30 bg-purple-500/10 p-5 text-left">
          <p className="text-sm font-semibold text-purple-300 mb-1">Short answer</p>
          <p className="text-gray-300 text-sm leading-relaxed">
            VitalHawks builds custom lists of CHROs, HR directors, HR heads and talent acquisition leaders, led by their direct
            mobile numbers with work emails alongside, for sales teams selling
            into the US, UK and UAE. Every mobile number and work email is
            checked by hand, with 95% accuracy at delivery. Wrong mobile
            numbers are replaced free on paid plans, and US mobiles are checked
            against the National Do Not Call Registry. It costs $1.25 per
            verified lead on the 3,000-lead plan, and you can get 10 verified
            leads built to your brief for free first.
          </p>
        </div>

        <div className="mt-10 flex items-center justify-center">
          <Link
            to="/SampleList"
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition"
          >
            Get 10 free verified leads
          </Link>
        </div>
      </section>

      {/* The gap */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why HR lists go stale fastest
          </h2>
          <p className="text-gray-400 max-w-2xl mb-10">
            It sounds like HR is the function most targeted by vendors, and the one where titles and people change most often.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">
                Everyone is selling to them
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                HR leaders are pitched by every HRMS, payroll, insurance, training and staffing vendor in the market. Standing out starts with reaching the right person.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">
                Title sprawl
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                CHRO, HR Head, VP People, Director of Talent, People Ops Lead — the same seniority under five names. Generic lists routinely target the wrong level.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">
                High rotation
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                HR leadership moves frequently. A database export from last year is full of people who have already left — which is why every contact of ours is verified before it ships.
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
                HR roles we cover
              </h3>
              <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
                <li>→ CHROs and HR heads</li>
                <li>→ HR directors and VPs of HR</li>
                <li>→ Talent acquisition and recruitment heads</li>
                <li>→ Learning and development heads</li>
                <li>→ Compensation and benefits heads</li>
                <li>→ People operations and HR business partners</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-purple-300">
                Where we find them
              </h3>
              <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
                <li>→ IT services, SaaS and technology</li>
                <li>→ Manufacturing and industrial companies</li>
                <li>→ Banking, lending and insurance</li>
                <li>→ Healthcare and hospital groups</li>
                <li>→ Retail, logistics and staffing</li>
                <li>→ Mid-market companies beyond the major cities</li>
              </ul>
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
            targeted list of HR heads or sustained delivery across an entire sector, the process is the same.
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
                accuracy — or replaced free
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

      {/* Which title to target */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
            Which HR title should you target, by company size?
          </h2>
          <p className="text-gray-300 leading-relaxed mb-8">
            It depends on company size. At small companies the founder, office manager or an HR manager usually decides on HR tools and services. At mid-size companies it is the Head of People, HR director or talent acquisition head. At large companies the CHRO signs off, but talent acquisition, L&D, compensation and benefits and HRIS heads often run the evaluation, so a list that covers both levels gets you more conversations.
          </p>
          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-sm text-left">
              <thead className="bg-white/5 text-gray-300">
                <tr>
                  <th className="px-4 py-3 font-medium">Company size</th>
                  <th className="px-4 py-3 font-medium">Who usually owns the decision</th>
                  <th className="px-4 py-3 font-medium">Test it</th>
                </tr>
              </thead>
              <tbody className="text-gray-400">
                {[["Small (roughly under 50 staff)", "Founder, office manager or HR manager"], ["Mid-size (roughly 50 to 500 staff)", "Head of People, HR director or talent acquisition head"], ["Large (500+ staff)", "CHRO for sign-off; talent acquisition, L&D, compensation and benefits and HRIS heads for the evaluation"]].map(([size, who]) => (
                  <tr key={size} className="border-t border-white/10">
                    <td className="px-4 py-3 text-gray-300">{size}</td>
                    <td className="px-4 py-3">{who}</td>
                    <td className="px-4 py-3">
                      <Link to="/SampleList" className="text-purple-300 hover:text-purple-200 underline">
                        Get 10 free leads for this title
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-400 text-sm mt-4 leading-relaxed">
            Selling into the UK? 'People Director' and 'Head of People' are common names for the top HR role there, so we search those titles too for UK lists.
          </p>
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

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#0b0b12] to-[#0a0a10] p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(120,80,255,0.12),transparent_60%)]"></div>
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl font-light text-gray-200 leading-tight">
              Would it be a bad idea to see 10 HR leaders from your own target list first?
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
      <RelatedGuides
        heading="Related lists"
        links={[
          { name: "CEO database", path: "/ceo-database" },
          { name: "COO database", path: "/coo-database" },
          { name: "CFO database", path: "/cfo-database" },
          { name: "Done-for-you lead lists", path: "/done-for-you-lead-lists" },
          { name: "Pricing", path: "/Pricing" },
        ]}
      />
    </div>
  );
}
