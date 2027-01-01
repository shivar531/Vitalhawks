import React from "react";
import Objections from "./Objections";
import WhoDecides from "./WhoDecides";
import WhenToCall from "./WhenToCall";
import FirstMinute from "./FirstMinute";
import SixLayerTag from "./SixLayerTag";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

const faqs = [
  {
    q: "Which operations roles can you reach?",
    a: "COOs, operations directors, VPs of Operations, general managers, plant and supply-chain heads, service-delivery heads, and founders who run operations. You define the seniority; we build to it.",
  },
  {
    q: "Can you filter COOs by industry and company size?",
    a: "Yes. Every list is custom-built around your ICP — industry, company size, revenue band, and geography. We can deliver COOs at 200+ employee manufacturers in Ohio, or ops heads at logistics firms in Texas, or whatever your target is.",
  },
  {
    q: "What if a company has no COO?",
    a: "Many do not. Tell us the work your product touches, and we look for the operations director, plant head or delivery head who is responsible for it.",
  },
  {
    q: "Can I get operations heads of one type of company only?",
    a: "Yes. You can ask for factories, logistics companies, hospitals, retail chains or service companies, and set the size and city as well.",
  },
  {
    q: "How many operations people can I get per company?",
    a: "As many as you need. Some clients want only the COO. Others want the COO and the head of each site.",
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

export default function COODatabase() {
  useSeo({
    title: "COO Database | COO & Operations Head Contacts | VitalHawks",
    description:
      "Verified COO contact lists — direct mobile numbers and work emails of COOs and operations heads you target. 100% accuracy guarantee, 2,000 fresh contacts a day.",
    path: "/coo-database",
  });

  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          COO & Operations Head Contacts
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
            COO and operations head database for India, the US, UK and UAE
          </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
            The person who keeps a company running is rarely sitting in front of an inbox. They do carry a phone.
          </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-sm leading-relaxed">
              VitalHawks finds COOs, operations directors, plant heads and delivery heads, and gives your team their direct mobile numbers with work emails. The title changes from company to company, so our team looks for the person who does the job. ₹29 per contact in India, ₹36 abroad, 10 free to start.
            </p>
        </div>

        <div className="mt-10 flex items-center justify-center">
          <Link
            to="/SampleList"
            className="px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
          >
            Get 10 free verified leads
          </Link>
        </div>
      </section>

      <WhoDecides
        layout="rows"
        title={"Who runs operations when nobody is called COO?"}
        intro={"Many companies have the job without the title. Look for the person who answers when the work stops."}
        cases={[
          ["Factory-led company", "Call the plant head or operations director", "They are responsible for output, people and cost on site."],
          ["Service company", "Call the head of delivery", "They promise dates to customers and have to keep them."],
          ["Retail or restaurant chain", "Call the head of operations, then the regional managers", "Head office chooses. The regions decide whether it works in the stores."],
          ["Founder-run company", "Call the founder", "The founder is often the COO as well, and may be looking for a way out of that job.", "/ceo-database", "See our CEO and founder database"],
        ]}
      />

      <WhenToCall
        layout="cards"
        title={"What makes a COO take a new supplier's call?"}
        intro={"A COO changes something when the operation is about to change. These are the four moments to look for."}
        heads={["What is happening", "Why it matters to them", "What your team can ask"]}
        rows={[
          ["A new site or warehouse is opening", "People, suppliers and systems must all be ready on the same day.", "“What could still delay the opening?”"],
          ["Orders are growing faster than the team", "Quality and delivery times come under pressure.", "“What breaks first when volume goes up?”"],
          ["The board wants lower costs", "Savings have to come without hurting the customer.", "“Which cost is the hardest to bring down without hurting service?”"],
          ["A supplier or system is being replaced", "Daily work cannot stop during the change.", "“What worries you most about making the switch?”"],
        ]}
      />

      <Objections
        title={"What do you say when a COO is too busy to talk?"}
        intro={"“Too busy” is often the most useful thing a COO can tell you. Ask what is taking the time."}
        who="The COO"
        pairs={[
          ["“We are too busy right now.”", "“What is taking up most of the time?”"],
          ["“Our current system works.”", "“Good. Where does your team still step in by hand?”"],
          ["“We cannot afford any disruption.”", "“Agreed. What would a safe first step look like to you?”"],
          ["“Talk to the site manager.”", "“I will. What would you want fixed at that site first?”"],
        ]}
      />

      {/* The gap */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why operations leaders slip past generic lists
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            It sounds like the ops leaders you want live in execution, not in their inbox, and their title means something different at every company.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">Heads-down, not inbox-first</h3>
              <p className="text-soft text-sm leading-relaxed">
                Operations leaders spend their day on the floor and in systems, not clearing email. A generic message rarely surfaces.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">Blurry titles</h3>
              <p className="text-soft text-sm leading-relaxed">
                COO, Operations Head, VP Operations, GM, Plant Head — the label shifts by company, and generic databases guess wrong.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">They change with the org</h3>
              <p className="text-soft text-sm leading-relaxed">
                Operations leadership moves as companies restructure. Old data points at roles that no longer exist — which is why every contact of ours is checked before delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Operations leaders and industries we cover</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">Operations roles we cover</h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">COOs and Chief Operating Officers</li>
                <li className="tick">Operations directors and VPs of Operations</li>
                <li className="tick">General managers and plant heads</li>
                <li className="tick">Supply chain and logistics heads</li>
                <li className="tick">Service delivery and quality heads</li>
                <li className="tick">Founders who run operations</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">Where we find them</h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Manufacturing and industrial</li>
                <li className="tick">Logistics, supply chain and e-commerce</li>
                <li className="tick">IT services, SaaS and technology</li>
                <li className="tick">Healthcare and pharma</li>
                <li className="tick">Real estate and infrastructure</li>
                <li className="tick">Mid-sized companies beyond the major cities</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <FirstMinute
        layout="band"
        title={"How do you earn ten minutes with a COO?"}
        intro={"A COO is usually in the middle of solving something. Ask about the work, in the words they use."}
        questions={[
          ["“Which part of the operation needs your attention every day?”", "That is where the problem is."],
          ["“What does an hour of delay there cost you?”", "Operations run on time, so an hour is easy to put a cost on."],
          ["“What happens there if your order volume doubles?”", "They have probably thought about it already. Let them say it aloud."],
        ]}
      />

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">COO database: your questions answered</h2>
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
          <p className="mt-8 text-soft">
            Price, delivery time, free replacement and payment are on our{" "}
            <Link to="/Pricing" className="text-accent underline">Pricing page</Link>.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-line on-plum bg-plum p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">Which operation could your team help first?</h2>
            <p className="mt-2 text-soft text-base leading-relaxed">
                Tell us which operation you can improve. We will find 10 people who run one like it, free.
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
          { name: "Manufacturing database", path: "/manufacturing-database" },
          { name: "Logistics database", path: "/logistics-database" },
          { name: "Procurement head database", path: "/procurement-head-database" },
          { name: "CFO database", path: "/cfo-database" },
          { name: "Pricing", path: "/Pricing" },
        ]}
      />
    </div>
  );
}
