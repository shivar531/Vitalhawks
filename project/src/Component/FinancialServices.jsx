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
    a: "Both. Direct mobile numbers plus verified work emails on every contact — so your team can call, email, and follow up by text from one list.",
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
      "Direct mobile numbers of CFOs, founders and finance leaders at lenders, fintechs and insurers in India, the US, UK and UAE, verified by our team. From ₹24 a lead, 10 free.",
    path: "/financial-services",
  });


  return (
    <div className="relative bg-page text-ink overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Background Glow */}

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          Financial Services
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          B2B contact data for
          <br />
          <span className="">
            financial services sales teams.
          </span>
        </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
          How many wrong numbers did your team call before it reached one finance leader? Direct mobile numbers and verified work emails of CFOs, founders, and
          finance leaders — at lenders, fintechs, asset managers, insurers, and advisory
          firms. Researched fresh, verified by our team, up to 2,000 contacts delivered a day.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint px-5 py-4 text-left">
          <p className="text-sm text-accent mb-2">
            Short answer
          </p>
          <p className="text-ink text-sm sm:text-base leading-relaxed">
            VitalHawks builds custom financial services contact lists around the direct mobile numbers of decision-makers, for sales teams selling into India, the US, UK and UAE. You choose the roles and firm types; every mobile number and work email is verified by our team, with a 100% accuracy guarantee: every wrong number is replaced free on paid plans, and US mobiles are checked against the National Do Not Call Registry. It costs ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts,
            and you can get 10 verified leads free first to test.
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
            className="px-6 py-3 rounded-lg border border-line text-ink text-sm font-medium hover:bg-surface transition"
          >
            See pricing
          </Link>
        </div>
      </section>

      <FirstMinute
        layout="list"
        title={"How do you open a call with a finance leader at a lender?"}
        intro={"Lenders weigh risk all day. Ask where the delay or the risk is, and they will tell you."}
        questions={[
          ["“How long does it take from application to money in the account?”", "A clear question with a clear number."],
          ["“Where does an application wait the longest?”", "Documents, checks or approval: this is where you may fit in."],
          ["“How many good customers go elsewhere during that wait?”", "A slow process is now a lost customer, and that is worth a meeting."],
        ]}
      />

      {/* Pain points */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why selling into finance is hard
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            Finance leaders change roles and companies, and most databases find out late. Your team pays for that in wrong calls.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Wrong numbers
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                A list can look complete and still have the wrong mobile number next to the CFO's name. Your team only finds out by calling.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Stale databases
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Finance roles rotate fast. Generic databases are full of people
                who changed firms a year ago — your emails bounce and your
                calls hit strangers.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Hours lost to research
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Your SDRs spend 2–3 hours a day hunting contact details instead
                of booking meetings — the most expensive research team you
                never meant to hire.
              </p>
            </div>
          </div>
        </div>
      </section>

      <WhenToCall
        layout="table"
        title={"When do lenders and finance companies have a reason to talk?"}
        intro={"The year-end rush, new targets and festive lending each bring a different problem to the same desk."}
        heads={["When you call", "What the finance company is busy with", "What your team can ask"]}
        rows={[
          ["January to March", "Year-end targets, and customers investing to save tax.", "“Where do applications get stuck in the year-end rush?”"],
          ["April to June", "New targets, new budgets and new partners.", "“Which of this year's targets will be the hardest to reach?”"],
          ["July to September", "Getting festive loan offers and systems ready.", "“How fast could you approve a loan if demand doubled?”"],
          ["October to December", "Festive lending for homes, vehicles and shopping.", "“What did the festive rush show you about your process?”"],
        ]}
      />

      {/* Case study proof */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-sm text-accent mb-4">
            Depth in your industry
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6 max-w-2xl">
            Finance is one of our deepest verticals
          </h2>
          <p className="text-soft max-w-2xl mb-8 leading-relaxed">
            In a single combined finance &amp; M&amp;A advisory project, our team
            processed over 4,500 contacts — de-duplicated at the person level,
            filtered for role relevance, and verified by our team before delivery.
            We know where finance decision-makers sit, how their titles map
            across lenders, fintechs, and advisory firms, and how to build a list
            your team can call the same day.
          </p>

          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">4,500+</p>
              <p className="text-xs text-mute mt-1">
                finance contacts processed in one project
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">100%</p>
              <p className="text-xs text-mute mt-1">
                accuracy guarantee — every wrong number replaced free
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">Up to 2,000</p>
              <p className="text-xs text-mute mt-1">fresh contacts delivered a day</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">100%</p>
              <p className="text-xs text-mute mt-1">verified by our team</p>
            </div>
          </div>
        </div>
      </section>

      <WhoDecides
        layout="bars"
        title={"Who decides at a finance company?"}
        intro={"Lending, collections, technology and compliance each have their own head. The product you sell points to one of them."}
        cases={[
          ["NBFC or lender", "Call the business head or the credit head", "One wants more loans. The other wants fewer bad ones. You may need both.", "/sales-head-database", "See our sales head database"],
          ["Fintech startup", "Call a founder or the product head", "They decide quickly if it helps the product.", "/ceo-database", "See our CEO and founder database"],
          ["Wealth or advisory firm", "Call the managing partner", "Clients trust the partner personally, so the partner chooses carefully."],
          ["Collections and recovery", "Call the collections head", "They know exactly what each unpaid month costs."],
        ]}
      />

      {/* How it works */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
            From brief to booked meetings in 3 steps
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-xs text-mute mb-3">
                Step 01
              </p>
              <h3 className="font-semibold mb-2">Tell us who you need</h3>
              <p className="text-soft text-sm leading-relaxed">
                Roles, firm types, geography, company size — for example, "CFOs
                at lenders with 100+ employees in New York and Texas."
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-xs text-mute mb-3">
                Step 02
              </p>
              <h3 className="font-semibold mb-2">We build and verify</h3>
              <p className="text-soft text-sm leading-relaxed">
                Our team researches and verifies every contact — direct
                mobile and work email, checked before it reaches you.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-xs text-mute mb-3">
                Step 03
              </p>
              <h3 className="font-semibold mb-2">
                Your team starts closing
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Up to 2,000 fresh, verified contacts a day — ready to plug into your
                CRM or outreach tool the same day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Roles you can target in financial services
          </h2>
          <p className="text-soft max-w-2xl mb-8">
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
              <li key={r.role} className="rounded-xl border border-line bg-surface p-5">
                <p className="font-medium text-ink">{r.role}</p>
                <p className="mt-2 text-sm text-soft leading-relaxed">{r.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Finance contact data: your questions answered</h2>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="group rounded-xl border border-line bg-surface"
              >
                <summary className="w-full flex items-center justify-between text-left px-5 py-4 cursor-pointer list-none">
                  <h3 className="font-medium text-base">{f.q}</h3>
                  <span className="text-accent text-xl shrink-0 ml-4 group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-soft text-sm leading-relaxed">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-line on-plum bg-plum p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">Which finance leader do you want to reach first?</h2>
            <p className="mt-2 text-soft text-base leading-relaxed">
              Tell us your target. We build 10 verified leads to it for free, so your team can call them and judge the data before you pay anything. From ₹24 a lead after that.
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
          { name: "CFO database", path: "/cfo-database" },
          { name: "CEO database", path: "/ceo-database" },
          { name: "Insurance contact data", path: "/insurance-contact-data" },
          { name: "Business insurance leads", path: "/business-insurance-leads" },
          { name: "Done-for-you lead lists", path: "/done-for-you-lead-lists" },
          { name: "Pricing", path: "/Pricing" },
        ]}
      />
    </div>
  );
}
