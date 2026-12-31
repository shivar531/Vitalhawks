import React from "react";
import WhoDecides from "./WhoDecides";
import WhenToCall from "./WhenToCall";
import FirstMinute from "./FirstMinute";
import SixLayerTag from "./SixLayerTag";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "How much does a pharma contact list cost?",
    a: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. It is a one-off purchase: no seats, no subscription, and you keep the file.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. Tell us the pharma companies and roles you want to reach and we build 10 verified leads to that exact brief for free. Dial the mobiles, check the emails with your own verifier and on LinkedIn, then decide.",
  },
  {
    q: "Which pharma roles can you reach?",
    a: "R&D and formulation heads, quality heads, QA/QC managers, regulatory affairs heads, plant and production heads, procurement heads, and founders or managing directors. We build to the roles you name — including technical decision-makers who rarely sit in generic databases.",
  },
  {
    q: "Which pharma sub-sectors do you cover?",
    a: "Formulations and generics, APIs and intermediates, contract manufacturers (CDMO/CMO), nutraceuticals, herbal and supplement manufacturing, plus pharma packaging and machinery suppliers — including plants well outside the major hubs.",
  },
  {
    q: "Do you provide direct mobile numbers?",
    a: "Yes. Direct mobile numbers plus verified work emails on every contact. Pharma R&D and quality leaders are easier to reach on a direct mobile number than by email.",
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
  { to: "/healthcare-database", label: "Healthcare database" },
  { to: "/manufacturing-database", label: "Manufacturing database" },
  { to: "/procurement-head-database", label: "Procurement head database" },
  { to: "/ceo-database", label: "CEO database" },
  { to: "/buy-b2b-lead-list", label: "Buy a B2B lead list" },
  { to: "/b2b-lead-list-pricing", label: "B2B lead list pricing" },
  { to: "/Pricing", label: "Pricing" },
];

export default function Pharmaceutical() {
  useSeo({
    title: "Pharma Database | Direct Mobiles of R&D, QA & Plant Heads",
    description:
      "Direct mobile numbers of R&D, QA/QC, regulatory and plant heads at Indian, US, UK and UAE pharma companies, verified by our team. 10 free leads, then from ₹24 a lead.",
    path: "/pharmaceutical-database",
  });


  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          Pharmaceuticals
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          Pharmaceutical company database
          <br />
          <span className="">
            for India, US, UK &amp; UAE.
          </span>
        </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
          Is your pharma pipeline stalling at the technical heads who never answer a cold email? Direct mobile numbers and verified work emails of R&amp;D heads,
          QA and QC leaders, regulatory affairs heads, and plant leaders at
          pharma companies. Verified by our team, in your inbox by the next
          morning.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-sm leading-relaxed">
            VitalHawks builds custom lists of pharma decision-makers (R&amp;D
            and formulation heads, QA/QC and regulatory heads, plant heads and
            founders) at formulation, API, CDMO and nutraceutical companies,
            led by their direct mobile numbers, for sales teams selling into
            India, the US, UK and UAE. Every mobile number and work email is
            verified by our team, with a 100% accuracy guarantee: every wrong number is
            replaced free on paid plans, and US mobiles are checked against the
            National Do Not Call Registry. It costs ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, and you can get 10 verified leads built to
            your brief for free first.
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

      <WhoDecides
        layout="bars"
        title={"Who approves a new supplier in a pharma company?"}
        intro={"Rarely one person. Start with the head whose work depends on what you sell."}
        cases={[
          ["Lab instruments and chemicals", "Call the R&D or QC head", "They use it every day and write the specification."],
          ["Plant equipment and clean rooms", "Call the plant head or engineering head", "They install it, qualify it and keep it running.", "/coo-database", "See our COO database"],
          ["Raw material and packaging", "Call the purchase head and the QA head", "Purchase can choose you. QA has to approve you.", "/procurement-head-database", "See our procurement head database"],
          ["Software for quality or regulatory work", "Call the QA head or regulatory head", "IT will check it, but the need starts with them."],
        ]}
      />

      <FirstMinute
        layout="columns"
        title={"How do you open a call with a QA or R&D head?"}
        intro={"Technical heads trust precise questions. Show that you understand their work before you describe yours."}
        questions={[
          ["“How do you do this step today, and who signs it off?”", "One answer gives you both the process and the approver."],
          ["“Where do you repeat work because a result or a document was not right?”", "Repeated work is time they cannot get back."],
          ["“What does that do to your release or filing date?”", "Everyone above them is watching that date."],
        ]}
      />

      {/* The gap */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why pharma decision-makers are hard to reach
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            Pharma buying decisions run through technical heads, and they are the people most often missing from ready-made databases.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Technical leaders aren't online
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                R&amp;D and QA leaders spend their day in a lab or on a
                production floor, not on a profile page. Scraped databases
                simply don't have them.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                One number for the whole plant
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Many pharma lists repeat one company number for every name. Your team needs the mobile number of the person who approves your product.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Beyond the big hubs
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Pharma manufacturing runs well beyond the big hubs, into
                regional plants and clusters. Global tools thin out fast outside the
                big hubs — that's where our researchers dig in.
              </p>
            </div>
          </div>
        </div>
      </section>

      <WhenToCall
        layout="timeline"
        title={"When does a pharma company look for a new supplier?"}
        intro={"Changing a supplier in pharma takes paperwork and approval, so it is done for a reason. These are the common ones."}
        heads={["What is happening", "What it means for the technical team", "What your team can ask"]}
        rows={[
          ["An inspection or audit is coming", "Records, training and systems all have to stand up to questions.", "“Which part of the audit takes your team the longest to prepare?”"],
          ["A new plant or line is being built", "Equipment has to be installed, tested and qualified.", "“What still has to be qualified before you can start?”"],
          ["A product is moving from R&D to the plant", "A process that worked in the lab has to work at full scale.", "“Where does the handover from R&D slow down?”"],
          ["An approved supplier is letting them down", "QA has to assess and approve the replacement.", "“What does a new supplier have to prove before you approve them?”"],
        ]}
      />

      {/* Proof */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-8 max-w-3xl">How soon can your team start calling pharma companies?</h2>
          <p className="text-soft max-w-3xl mb-8 text-lg leading-relaxed">We usually deliver 2,000 contacts in 24 hours. Every one is verified by our team first.</p>

          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">100%</p>
              <p className="text-xs text-mute mt-1">
                accuracy guarantee — every wrong number replaced free
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">6 layers</p>
              <p className="text-xs text-mute mt-1">of verification before delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Pharma roles and segments we cover</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Decision-maker roles
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">R&amp;D and formulation development heads</li>
                <li className="tick">Quality heads, QA and QC managers</li>
                <li className="tick">Regulatory affairs heads</li>
                <li className="tick">Plant heads and production heads</li>
                <li className="tick">Procurement and purchase heads</li>
                <li className="tick">Founders and managing directors</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Sub-sectors we know
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Formulations and generics</li>
                <li className="tick">APIs and intermediates</li>
                <li className="tick">Contract manufacturing (CDMO/CMO)</li>
                <li className="tick">Nutraceuticals and supplements</li>
                <li className="tick">Herbal and botanical products</li>
                <li className="tick">Packaging and pharma machinery suppliers</li>
              </ul>
              <p className="mt-4 text-mute text-xs leading-relaxed">
                Selling to hospitals and clinics instead? See the{" "}
                <Link to="/healthcare-database" className="text-accent underline">
                  healthcare database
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

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Pharma database: your questions answered</h2>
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
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">Which pharma company should know about you?</h2>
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
