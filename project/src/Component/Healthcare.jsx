import React from "react";
import WhoDecides from "./WhoDecides";
import WhenToCall from "./WhenToCall";
import FirstMinute from "./FirstMinute";
import SixLayerTag from "./SixLayerTag";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "How much does a healthcare contact list cost?",
    a: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. You pay per verified contact and keep the file — no seats, credits or annual contract.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. We build 10 verified leads to your exact healthcare criteria for free. Run them through your own email verifier and check them on LinkedIn before you spend anything.",
  },
  {
    q: "Which healthcare roles can you reach?",
    a: "Hospital directors and medical superintendents, CIOs and IT heads, procurement and materials heads, administration and operations heads, lab and diagnostics directors, and founders or promoters. We build to the roles you name — including administrators who rarely sit in generic databases.",
  },
  {
    q: "Which healthcare sub-sectors do you cover?",
    a: "Multi-speciality and super-speciality hospitals, diagnostics and pathology chains, imaging centres, clinic networks, day-care and speciality centres, and healthcare technology platforms — in major cities and smaller markets alike.",
  },
  {
    q: "Do you provide direct mobile numbers?",
    a: "Yes. Direct mobile numbers plus verified work emails on every contact. Hospital administrators and IT heads move around the hospital all day, so a mobile number is the best way to reach them.",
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

export default function Healthcare() {
  useSeo({
    title: "Healthcare Contact Database | Verified Direct Mobiles",
    description:
      "Direct mobile numbers of hospital directors, healthcare CIOs and procurement heads in India, the US, UK and UAE, verified by our team. From ₹24 a lead, 10 free leads.",
    path: "/healthcare-database",
  });

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };


  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          Healthcare
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          Healthcare contact
          <br />
          <span className="">
            database for India, US, UK & UAE.
          </span>
        </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
          How many of the hospital numbers on your list belong to the person who approves the purchase? Direct mobile numbers and verified work emails of hospital
          directors, CIOs, procurement and administration heads across
          hospitals, diagnostics chains, and clinic networks. Researched fresh, verified by our team,
          up to 2,000 contacts delivered a day.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint px-5 py-4 text-left">
          <p className="text-sm text-accent mb-2">
            Short answer
          </p>
          <p className="text-soft text-sm leading-relaxed">
            VitalHawks builds custom healthcare contact lists for sales teams
            selling into India, the US, UK and UAE: hospital directors, healthcare
            CIOs, procurement and administration heads, chosen to your exact
            criteria. Each lead comes with the person's direct mobile number and work email, verified by our team, with a 100% accuracy guarantee: every wrong number is replaced free on paid plans, and US mobiles are checked against the National Do Not Call Registry. Pricing is ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, and you can test 10 free verified leads first.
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
            className="px-6 py-3 rounded-lg border border-line text-ink text-sm font-medium hover:border-accent transition"
          >
            See pricing
          </Link>
        </div>
      </section>

      <WhenToCall
        layout="cards"
        title={"When do hospitals start looking for something new?"}
        intro={"Hospitals rarely change suppliers in a normal week. Look for the weeks that are not normal."}
        heads={["What is happening", "What the hospital has to handle", "What your team can ask"]}
        rows={[
          ["A new hospital or wing is opening", "Equipment, staff and systems, all before the first patient.", "“What has to be ready on day one?”"],
          ["An accreditation visit is near", "Every department has to show that it follows the standard.", "“Which standard takes the most work to show?”"],
          ["The monsoon months in India", "Fever cases rise, and beds and labs fill up.", "“Which department feels the pressure first?”"],
          ["Annual contracts are being renewed", "Purchase heads compare suppliers for the year ahead.", "“Which supplier would you change if changing were easy?”"],
        ]}
      />

      <WhoDecides
        layout="rows"
        title={"Who says yes in a hospital?"}
        intro={"A small clinic and a hospital chain may buy the same thing in completely different ways."}
        cases={[
          ["Clinic or nursing home", "Call the doctor who owns it", "One person treats the patients and signs the cheques."],
          ["Single large hospital", "Call the medical director or the administrator", "The doctor confirms the need. The administrator finds the budget."],
          ["Hospital chain", "Call the purchase head at head office", "One contract can cover every hospital in the group.", "/procurement-head-database", "See our procurement head database"],
          ["Diagnostics lab", "Call the lab director or the operations head", "They count tests per day, so speak about speed and cost per test.", "/coo-database", "See our COO database"],
        ]}
      />

      {/* Proof */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-sm text-accent mb-4">
            Depth in your sector
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6 max-w-3xl">
            A 112-keyword targeting system, built for one campaign
          </h2>
          <p className="text-soft max-w-3xl mb-8 leading-relaxed">
            A cybersecurity company needed to reach decision-makers at hospitals
            and diagnostics chains. Instead of pulling a generic healthcare
            list, we built a structured taxonomy of 112 targeting keywords
            across ten healthcare sub-verticals, filtered every contact for
            role-level relevance, and de-duplicated at the person level so the
            same buyer never appeared twice. That is the level of targeting we
            bring to healthcare lists — and we now deliver up to 2,000 fresh
            contacts a day when you need volume.
          </p>

          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">112</p>
              <p className="text-xs text-mute mt-1">
                targeting keywords built
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">100%</p>
              <p className="text-xs text-mute mt-1">
                accuracy guarantee — every wrong number replaced free
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">
                Up to 2,000
              </p>
              <p className="text-xs text-mute mt-1">
                fresh contacts delivered a day
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">6 layers</p>
              <p className="text-xs text-mute mt-1">of verification</p>
            </div>
          </div>
        </div>
      </section>

      {/* The gap */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why healthcare decision-makers are hard to reach
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            Hospital buying runs through administrators and technology heads, and very few ready-made databases have their correct mobile numbers.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Administrators aren't online
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Hospital administrators, procurement heads, and IT leads run
                operations, not profiles. Databases built by scraping the
                internet simply don't have them.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                The number is not theirs
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Most healthcare lists give one number for the whole hospital. The person who approves your contract has a different one.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Chains, groups and standalones
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                From multi-city chains to single-location diagnostics centres,
                structures differ wildly. Our researchers map who actually decides
                in each.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FirstMinute
        layout="list"
        title={"What do you say when a hospital director picks up?"}
        intro={"They may be between two meetings. One clear question is better than a long introduction."}
        questions={[
          ["“In which department do patients wait the longest?”", "Most hospital directors can name it without checking."],
          ["“What causes the wait: people, equipment or process?”", "They choose the problem, and you learn who else should be in the meeting."],
          ["“How many patients leave before they are seen?”", "Care and revenue are now part of the same conversation."],
        ]}
      />

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Healthcare roles and facilities we cover</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Decision-maker roles
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Hospital directors and medical superintendents</li>
                <li className="tick">CIOs, IT heads and digital transformation leads</li>
                <li className="tick">Procurement and materials heads</li>
                <li className="tick">Administration and operations heads</li>
                <li className="tick">Lab directors and diagnostics heads</li>
                <li className="tick">Founders, promoters and managing directors</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Sub-sectors we know
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Multi-speciality and super-speciality hospitals</li>
                <li className="tick">Diagnostics and pathology lab chains</li>
                <li className="tick">Imaging and radiology centres</li>
                <li className="tick">Clinic and polyclinic networks</li>
                <li className="tick">Day-care and speciality centres</li>
                <li className="tick">Healthcare technology and HIS platforms</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Healthcare database: your questions answered</h2>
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

      {/* Related */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-semibold mb-6">Related lists</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <li><Link to="/pharmaceutical-database" className="text-accent hover:underline">Pharmaceutical company database</Link></li>
            <li><Link to="/cio-database" className="text-accent hover:underline">CIO and IT head contacts</Link></li>
            <li><Link to="/procurement-head-database" className="text-accent hover:underline">Procurement head contacts</Link></li>
            <li><Link to="/done-for-you-lead-lists" className="text-accent hover:underline">Done-for-you lead lists</Link></li>
            <li><Link to="/zoominfo-alternative" className="text-accent hover:underline">ZoomInfo alternative</Link></li>
            <li><Link to="/Pricing" className="text-accent hover:underline">Pricing: from ₹24 a lead</Link></li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-line on-plum bg-plum p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">Which hospital do you want to speak to first?</h2>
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
