import RelatedGuides from "./RelatedGuides";
import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "How much does a CEO contact list cost?",
    a: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. It is a one-off purchase: no seats, no subscription, and you keep the file.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. Tell us the founders or CEOs you want to reach and we build 10 verified leads to that exact brief for free. Check them with your own email verifier and on LinkedIn, then decide.",
  },
  {
    q: "Which leadership roles can you reach?",
    a: "CEOs, founders and co-founders, managing directors and promoters, business and country heads, directors, and partners. We build to the seniority and company profile you name.",
  },
  {
    q: "Can you filter CEOs by industry and company size?",
    a: "Yes. Every list is custom-built around your ICP — industry, company size, revenue band, and geography. We can deliver founders of 50-200 employee manufacturers in the Midwest, or SaaS CEOs in Austin, or whatever your target is.",
  },
  {
    q: "Do you provide direct mobile numbers?",
    a: "Yes. Direct mobile numbers plus verified work emails on every contact. With founders and CEOs, the mobile number is the whole game — office lines and generic inboxes never reach them.",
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
  { to: "/coo-database", label: "COO database" },
  { to: "/cfo-database", label: "CFO database" },
  { to: "/sales-head-database", label: "Sales head database" },
  { to: "/hr-director-database", label: "HR director database" },
  { to: "/executive-mobile-numbers", label: "How to find executive phone numbers" },
  { to: "/done-for-you-lead-lists", label: "Done-for-you lead lists" },
  { to: "/zoominfo-alternative", label: "ZoomInfo alternative" },
  { to: "/Pricing", label: "Pricing" },
];

export default function CEODatabase() {
  useSeo({
    title: "CEO Database | Direct Mobiles of Founders & CEOs from ₹24",
    description:
      "Direct mobiles of CEOs and founders in India, the US, UK and UAE, human-verified with work emails. Wrong mobiles replaced free, US mobiles DNC-checked. From ₹24 a lead.",
    path: "/ceo-database",
  });


  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <p className="text-sm text-accent mb-4 ">
          CEO & Founder Contacts
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          CEO database for India, US, UK & UAE,
          <br />
          <span className="">
            built to your ICP.
          </span>
        </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
          When your reps call a founder, how often do they get the founder, and how often an assistant or a dead line? Direct mobile numbers and verified work emails of CEOs, founders, and managing directors — filtered by industry, company size, and geography. Human-verified, with up to 2,000 fresh contacts delivered a day.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-sm leading-relaxed">
            VitalHawks builds custom lists of CEOs, founders and managing
            directors, led by their direct mobile numbers, for sales teams selling into India, the US, UK and UAE. Every mobile number and work email is human-verified and backed by a 100% accuracy guarantee: every wrong mobile number is replaced free within 48 hours on paid plans, and US mobiles are checked against the National Do Not Call Registry. It costs ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts,
            and you can get 10 verified leads built to your brief for free first.
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/SampleList"
            className="px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
          >
            Get 10 free verified leads
          </Link>
          <Link
            to="/Pricing"
            className="px-6 py-3 rounded-lg border border-line text-sm font-medium text-ink hover:bg-surface transition"
          >
            See pricing
          </Link>
        </div>
      </section>

      {/* The gap */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why founder contacts are worth getting right
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            It sounds like you already know the founder signs off on most purchases in a mid-market company. The hard part is reaching them before a competitor does.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                The real decision-maker
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                In owner-run companies, the promoter decides — not a committee. One correct mobile number can be worth an entire department's worth of outreach.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Impossible to reach cold
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Founders don't answer generic office lines and rarely read info@ inboxes. Without a direct number, you're not in the conversation.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Owner-run, not listed
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                The mid-market is full of profitable owner-run companies that big databases barely cover. Those are exactly the ones our researchers dig into.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
            Who we help you reach
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Leadership roles we cover
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">CEOs and Chief Executive Officers</li>
                <li className="tick">Founders and co-founders</li>
                <li className="tick">Managing directors and promoters</li>
                <li className="tick">Business heads and country heads</li>
                <li className="tick">Directors and board members</li>
                <li className="tick">Partners at firms and practices</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Where we find them
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Manufacturing and industrial companies</li>
                <li className="tick">IT services, SaaS and technology</li>
                <li className="tick">Financial services and insurance</li>
                <li className="tick">Healthcare and pharma</li>
                <li className="tick">Real estate and construction</li>
                <li className="tick">Owner-run mid-market firms</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-sm text-accent mb-4">
            Built for scale
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6 max-w-3xl">
            Built for volume: up to 2,000 fresh contacts a day.
          </h2>
          <p className="text-soft max-w-3xl mb-8 leading-relaxed">
            When a leading marketplace needed verified contacts delivered
            continuously, at volume, we delivered 500–600 human-verified contacts
            every working day for three consecutive weeks — with no drop in
            accuracy from day one to day twenty-one. Whether you need one
            targeted list of founders or sustained delivery across an entire market, the process is the same.
          </p>

          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">500–600</p>
              <p className="text-xs text-mute mt-1">
                a day for a marketplace, 3 weeks straight
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">100%</p>
              <p className="text-xs text-mute mt-1">
                accuracy guarantee — wrong mobiles replaced free
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">
                2,000
              </p>
              <p className="text-xs text-mute mt-1">
                fresh contacts delivered a day
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">Human</p>
              <p className="text-xs text-mute mt-1">
                verified, every batch
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
            Common questions
          </h2>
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

      {/* Related lists */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
            Related lists
          </h2>
          <div className="flex flex-wrap gap-3">
            {related.map((r) => (
              <Link
                key={r.to}
                to={r.to}
                className="px-4 py-2 rounded-lg border border-line bg-surface text-sm text-soft hover:text-ink hover:border-line transition"
              >
                {r.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-line on-plum bg-plum p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">
              Would it be a bad idea to see 10 founders from your own target list first?
            </h2>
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
          { name: "CXO database India", path: "/cxo-database-india" },
          { name: "Company database India", path: "/company-database-india" },
          { name: "CFO database", path: "/cfo-database" },
          { name: "Pricing", path: "/Pricing" },
        ]}
      />
    </div>
  );
}
