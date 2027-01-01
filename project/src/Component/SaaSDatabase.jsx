import React from "react";
import WhoDecides from "./WhoDecides";
import WhenToCall from "./WhenToCall";
import FirstMinute from "./FirstMinute";
import SixLayerTag from "./SixLayerTag";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "Which SaaS roles can you reach?",
    a: "Founders and co-founders, CEOs, VPs and Heads of Sales, VPs and Heads of Marketing, Heads of Growth and Demand Gen, CTOs and VP Engineering, product and RevOps leaders. SaaS buying rarely sits with one person — you tell us the seniority and function, and we build to it.",
  },
  {
    q: "Can you filter SaaS companies by stage, size or category?",
    a: "Yes. Every list is custom-built around your ICP — funding stage, headcount, revenue band, SaaS category (vertical, horizontal, fintech, martech, devtools, HR tech) and geography. We can deliver Series A fintech-SaaS founders in San Francisco, or marketing heads at 200+ employee SaaS firms nationwide, or whatever your target is.",
  },
  {
    q: "Can I get SaaS companies that raised funding?",
    a: "Tell us the funding stage you sell to, and our team will confirm how many companies match before you order.",
  },
  {
    q: "Can I choose one category, such as HR software or fintech?",
    a: "Yes. Name the category and we keep the list to companies that sell that kind of software.",
  },
  {
    q: "Should I call the founder or the team lead?",
    a: "In a company of under 50 people, call a founder. In a larger one, call the head of the team that will use your product.",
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
      "Direct mobile numbers of SaaS founders, sales and marketing leaders in India, the US, UK and UAE, verified by our team. 100% accuracy guarantee. From ₹24 a lead.",
    path: "/saas-companies-database",
  });

  return (
    <div className="relative bg-page text-ink overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          SaaS &amp; Software Company Contacts
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
            SaaS companies database: founders and growth heads in India, the US, UK and UAE
          </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
            SaaS teams try new tools quickly and drop them just as quickly. The first conversation decides which one you are.
          </p>

        <div className="mt-8 max-w-2xl mx-auto text-left rounded-2xl border border-line bg-tint p-5">
          <p className="text-sm text-accent mb-2">Short answer</p>
          <p className="text-soft leading-relaxed">
              A VitalHawks SaaS list gives you founders, heads of growth, sales heads, product heads and CTOs at software companies, with their mobile numbers and work emails. Tell us the category, size and country. Each contact is ₹29 in India or ₹36 abroad, and 10 are yours to test free.
            </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/SampleList"
            className="px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
          >
            Get 10 free verified leads
          </Link>
          <Link to="/Pricing" className="text-sm text-accent underline underline-offset-4">
            See pricing
          </Link>
        </div>
      </section>

      {/* The gap */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why SaaS decision-makers are hard to pin down
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            It sounds like SaaS teams are flat, fast and full of stakeholders, and the person who signs is not always the person who evaluates.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">The most saturated inbox in B2B</h3>
              <p className="text-soft text-sm leading-relaxed">
                SaaS leaders get pitched by everyone selling to SaaS. Generic email lists land in a sea of identical outreach — a direct mobile is how you break through.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">Buying is a committee</h3>
              <p className="text-soft text-sm leading-relaxed">
                Founder, Head of Sales, RevOps, the champion who'll actually use it — SaaS deals touch several people. We build multi-stakeholder lists, not just one name per company.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">Titles move with the round</h3>
              <p className="text-soft text-sm leading-relaxed">
                A "growth lead" at seed becomes a "VP Marketing" after Series A. Stale databases point at roles that have already changed — which is why every contact of ours is checked before delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      <WhenToCall
        layout="timeline"
        title={"What stage is the SaaS company at when you call?"}
        intro={"Two SaaS companies of the same size can need opposite things. The stage tells you which conversation to have."}
        heads={["Stage", "What the team is trying to prove", "What your team can ask"]}
        rows={[
          ["Just raised funding", "That the money turns into growth.", "“Which number has to move first?”"],
          ["Hiring the first sales team", "That someone other than the founder can sell it.", "“What does a new salesperson need in the first month?”"],
          ["Renewals are slipping", "That customers use the product and stay.", "“What do customers say when they cancel?”"],
          ["Entering a new market", "That buyers there want it too.", "“What do you not know about that market yet?”"],
        ]}
      />

      <WhoDecides
        layout="rows"
        title={"Who buys inside a SaaS company?"}
        intro={"Teams in SaaS companies often choose their own tools. Call the team that has the problem."}
        cases={[
          ["Under 50 people", "Call a founder", "Founders approve most new spending at this size.", "/ceo-database", "See our CEO and founder database"],
          ["Sales and marketing tools", "Call the head of growth or the revenue head", "They have a target, a budget and little patience.", "/cmo-database", "See our CMO database"],
          ["Developer tools and cloud", "Call the CTO or the VP of engineering", "Engineers try it first. The CTO agrees the contract.", "/cio-database", "See our CIO and IT head database"],
          ["Customer support and onboarding", "Call the head of customer success", "They see the cancellations before anyone else does."],
        ]}
      />

      <FirstMinute
        layout="band"
        title={"What do you ask a SaaS founder first?"}
        intro={"Talk about their customers before you talk about software."}
        questions={[
          ["“Who is your best customer, and how did you find them?”", "They will tell you who they really want to sell to."],
          ["“Why are there not ten more like them yet?”", "The honest answer is the problem to solve."],
          ["“How many months do you have to work that out?”", "Ask it gently. They ask themselves the same question."],
        ]}
      />

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">SaaS roles and categories we cover</h2>
          <p className="text-soft mb-8 max-w-3xl leading-relaxed">
            Looking for software companies in one city? See{" "}
            <Link to="/database-provider-bangalore" className="text-accent underline underline-offset-4">which Bangalore areas have which companies</Link>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">SaaS roles we cover</h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Founders, co-founders and CEOs</li>
                <li className="tick">VPs and Heads of Sales</li>
                <li className="tick">VPs and Heads of Marketing / Demand Gen</li>
                <li className="tick">Heads of Growth and RevOps</li>
                <li className="tick">CTOs, VP Engineering and product leaders</li>
                <li className="tick">Customer success and partnerships heads</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">SaaS categories we cover</h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Vertical and horizontal SaaS</li>
                <li className="tick">Fintech, insurtech and payments SaaS</li>
                <li className="tick">Martech, sales tech and RevOps tools</li>
                <li className="tick">Developer tools and infrastructure</li>
                <li className="tick">HR tech, ed-tech and D2C enablement</li>
                <li className="tick">Early-stage to growth-stage, nationwide</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">SaaS database: your questions answered</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-xl border border-line bg-surface">
                <summary className="w-full flex items-center justify-between text-left px-5 py-4 cursor-pointer list-none">
                  <span className="font-medium">{f.q}</span>
                  <span className="text-accent text-xl shrink-0 ml-4 group-open:rotate-45 transition">+</span>
                </summary>
                <p className="px-5 pb-5 text-soft text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-soft">
            Price, delivery time, free replacement and payment are on our{" "}
            <Link to="/Pricing" className="text-accent underline">Pricing page</Link>.
          </p>
        </div>
      </section>

      {/* Related lists */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">Related lists</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
            <li><Link to="/sales-head-database" className="text-accent hover:underline">Sales head contact database</Link></li>
            <li><Link to="/it-company-database" className="text-accent hover:underline">IT company database</Link></li>
            <li><Link to="/cio-database" className="text-accent hover:underline">CIO contact database</Link></li>
            <li><Link to="/cybersecurity-companies-database" className="text-accent hover:underline">Cybersecurity company database</Link></li>
            <li><Link to="/apollo-alternative" className="text-accent hover:underline">Apollo alternative</Link></li>
            <li><Link to="/Pricing" className="text-accent hover:underline">Pricing: from ₹24 a lead</Link></li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-line on-plum bg-plum p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">Which SaaS founder do you want to speak to?</h2>
            <p className="mt-2 text-soft text-base leading-relaxed">
                Describe your best SaaS customer. We will find 10 more like them, free.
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
    </div>
  );
}
