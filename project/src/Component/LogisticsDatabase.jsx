import React from "react";
import WhoDecides from "./WhoDecides";
import WhenToCall from "./WhenToCall";
import FirstMinute from "./FirstMinute";
import SixLayerTag from "./SixLayerTag";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "How much does a logistics contact list cost?",
    a: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. It is a one-off purchase: no seats, no subscription, and you keep the file.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. Tell us the logistics companies and roles you want to reach and we build 10 verified leads to that exact brief for free. Dial the mobiles, check the emails with your own verifier and on LinkedIn, then decide.",
  },
  {
    q: "Which logistics and supply chain roles can you reach?",
    a: "Founders and MDs, COOs and operations heads, supply chain heads, logistics and transport heads, warehouse and fulfilment heads, procurement heads, and branch or regional heads. You define the seniority; we build to it.",
  },
  {
    q: "Can you filter by logistics sub-sector and size?",
    a: "Yes. Every list is custom-built around your ICP — sub-sector (3PL, freight forwarding, warehousing, last-mile, cold chain, e-commerce fulfilment), company size, revenue band and geography. We can deliver ops heads at 3PL firms in Chicago, or supply chain heads at cold-chain companies nationwide, or whatever your target is.",
  },
  {
    q: "Do you provide direct mobile numbers?",
    a: "Yes. Direct mobile numbers plus verified work emails on every contact. Logistics leaders run on the ground and on the phone, not in their inbox — a direct line is how you actually reach them.",
  },
  {
    q: "How fast can we get a list?",
    a: "Send us your brief and we research your list fresh for your order, not pulled from an old database. We deliver up to 2,000 contacts a day: 1,000 leads within a day, 5,000 in about 3 days and 10,000 in about 5 days.",
  },
  {
    q: "How accurate is the data?",
    a: "We give a 100% accuracy guarantee: every wrong number is replaced free within 48 hours. Every contact is researched and verified by our team, not exported from a stale database. The free replacement covers every direct mobile number on paid plans. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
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
  { to: "/manufacturing-database", label: "Manufacturing database" },
  { to: "/procurement-head-database", label: "Procurement head database" },
  { to: "/coo-database", label: "COO database" },
  { to: "/ceo-database", label: "CEO database" },
  { to: "/buy-b2b-lead-list", label: "Buy a B2B lead list" },
  { to: "/b2b-lead-list-pricing", label: "B2B lead list pricing" },
  { to: "/Pricing", label: "Pricing" },
];

export default function LogisticsDatabase() {
  useSeo({
    title: "Logistics Database | Direct Mobiles of Ops & Supply Chain Heads",
    description:
      "Direct mobile numbers of operations, supply chain and warehouse heads at Indian, US, UK and UAE logistics, 3PL and freight firms, verified by our team. 10 free leads, then from ₹24 a lead.",
    path: "/logistics-database",
  });

  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          Logistics &amp; Supply Chain Contacts
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          Logistics &amp; supply chain database for India, US, UK &amp; UAE,
          <br />
          <span className="">
            built to your ICP.
          </span>
        </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
          How many logistics owners pick up a call from a number they don't know, and how many never see your email? Direct mobile numbers and verified work emails of founders, operations and supply chain leaders at logistics, 3PL, freight and warehousing companies — filtered by sub-sector, size and geography. Researched fresh and verified by our team, up to 2,000 contacts delivered a day.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-sm leading-relaxed">
            VitalHawks builds custom lists of logistics and supply chain
            decision-makers (founders, COOs, operations, supply chain, transport
            and warehouse heads) at 3PL, freight, warehousing and last-mile
            companies, led by their direct mobile numbers, for sales teams
            selling into India, the US, UK and UAE. Every mobile number and work email
            is verified by our team, with a 100% accuracy guarantee: every wrong
            number is replaced free on paid plans, and US mobiles are checked
            against the National Do Not Call Registry. It costs ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, and you can get 10 verified
            leads built to your brief for free first.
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

      <FirstMinute
        layout="columns"
        title={"What do you ask a logistics head who has two minutes?"}
        intro={"Their phone rings all day. Keep the opening short, and ask about movement."}
        questions={[
          ["“Which route or customer gives your team the most trouble?”", "There is always one, and they will know it at once."],
          ["“Is it vehicles, people or paperwork?”", "Three choices make it quick to answer."],
          ["“What happens if that customer moves to another company?”", "A delayed truck is a bad day. A lost account is a bad year."],
        ]}
      />

      <WhoDecides
        layout="bars"
        title={"Who do you call in a logistics company?"}
        intro={"A fleet owner, a warehouse head and a freight forwarder have three different problems. So they have three different buyers."}
        cases={[
          ["Fleet owner", "Call the owner or the fleet manager", "Fuel, tyres, drivers and downtime are on their mind every day.", "/ceo-database", "See our CEO and founder database"],
          ["Warehousing and 3PL company", "Call the operations head", "They answer for space, people and accuracy.", "/coo-database", "See our COO database"],
          ["Freight forwarder", "Call the managing director or the branch head", "Branches often work like separate businesses."],
          ["Ecommerce delivery company", "Call the head of supply chain or technology", "Software decides how fast a parcel moves, so both have a say."],
        ]}
      />

      {/* The gap */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why logistics decision-makers slip past generic lists
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            It seems like logistics is a fragmented, field-heavy industry where the people who decide are rarely at a desk.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">On the ground, not on email</h3>
              <p className="text-soft text-sm leading-relaxed">
                Ops and transport heads spend their day at hubs, warehouses and on calls. A generic email rarely surfaces — a direct mobile does.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">A long tail beyond the big names</h3>
              <p className="text-soft text-sm leading-relaxed">
                Past the national 3PLs sits a huge base of regional freight, warehousing and last-mile firms in smaller cities — where global databases thin out and our researchers dig in.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">Titles vary widely</h3>
              <p className="text-soft text-sm leading-relaxed">
                COO, Head of Supply Chain, Logistics Head, GM Operations, Branch Head — the label shifts by company, and generic databases guess wrong.
              </p>
            </div>
          </div>
        </div>
      </section>

      <WhenToCall
        layout="table"
        title={"When does a logistics company need help the most?"}
        intro={"In India the year builds up to the festive rush. The help has to be arranged before the trucks are full."}
        heads={["When you call", "What the operations team is doing", "What your team can ask"]}
        rows={[
          ["April to June", "Planning space, vehicles and routes for the year.", "“Which route or warehouse ran out of capacity last season?”"],
          ["July to September", "Adding people, vehicles and space before the festive rush.", "“How many extra people will you need, and by when?”"],
          ["October to December", "Peak shipping, and then the returns.", "“What went wrong most often in the peak weeks?”"],
          ["January to March", "Year-end dispatches, and customer contracts for the new year.", "“Which customer contracts are up for renewal?”"],
        ]}
      />

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Logistics roles and company types we cover</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">Logistics roles we cover</h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Founders, promoters and MDs</li>
                <li className="tick">COOs and operations heads</li>
                <li className="tick">Supply chain and logistics heads</li>
                <li className="tick">Warehouse and fulfilment heads</li>
                <li className="tick">Procurement and vendor heads</li>
                <li className="tick">Branch and regional heads</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">Sub-sectors we cover</h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">3PL and contract logistics</li>
                <li className="tick">Freight forwarding and shipping</li>
                <li className="tick">Warehousing and distribution</li>
                <li className="tick">Last-mile and courier</li>
                <li className="tick">Cold chain and temperature-controlled</li>
                <li className="tick">E-commerce fulfilment and supply chain tech</li>
              </ul>
              <p className="mt-4 text-mute text-xs leading-relaxed">
                Selling to the shippers themselves? See the{" "}
                <Link to="/manufacturing-database" className="text-accent underline">
                  manufacturing database
                </Link>
                . Selling to buying teams? See the{" "}
                <Link to="/procurement-head-database" className="text-accent underline">
                  procurement head database
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-8 max-w-3xl">How soon can your team start calling logistics companies?</h2>
          <p className="text-soft max-w-3xl mb-8 text-lg leading-relaxed">We usually deliver 2,000 contacts in 24 hours. Every one is verified by our team first.</p>

          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">100%</p>
              <p className="text-xs text-mute mt-1">accuracy guarantee — every wrong number replaced free</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">6 layers</p>
              <p className="text-xs text-mute mt-1">of verification before delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Logistics database: your questions answered</h2>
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
                <p className="px-5 pb-5 text-soft text-sm leading-relaxed">{f.a}</p>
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
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">Which logistics company should your team call before the next peak?</h2>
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
    </div>
  );
}
