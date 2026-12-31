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
    q: "Which real estate roles can you reach?",
    a: "Promoters and managing directors, project heads and directors, procurement and purchase heads, construction and site heads, design and technical heads, and facility or operations heads. We build to the roles you name.",
  },
  {
    q: "Which real estate sub-sectors do you cover?",
    a: "Residential, commercial and retail developers, EPC and infrastructure contractors, industrial and warehousing developers, township projects, and facility management companies. We deliberately exclude brokers, listing portals, and consultants unless you ask for them.",
  },
  {
    q: "Do you provide direct mobile numbers?",
    a: "Yes. Direct mobile numbers plus verified work emails on every contact. In real estate, a mobile number is the only reliable way to reach a promoter or project head — sales gallery lines never get there.",
  },
  {
    q: "How fast can we get a list?",
    a: "Send us your brief and we research your list fresh for your order, not pulled from an old database. We deliver up to 2,000 contacts a day: 1,000 leads within a day, 5,000 in about 3 days and 10,000 in about 5 days.",
  },
  {
    q: "How accurate is the data?",
    a: "Every contact is built on our own research platform and verified by our team before it reaches you — not exported from a stale database. We give a 100% accuracy guarantee: every wrong number is replaced free within 48 hours.",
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

export default function RealEstate() {
  useSeo({
    title: "Real Estate Company Database | VitalHawks",
    description:
      "Verified real estate contacts — direct mobiles and work emails of builders, developers and project heads. Brokers excluded. 100% accuracy guarantee.",
    path: "/real-estate-database",
  });


  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          Real Estate
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          Real estate company
          <br />
          <span className="">
            database for India, US, UK & UAE.
          </span>
        </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
          How much of your last real estate list was brokers and portals instead of builders? Direct mobile numbers and verified work emails of builders,
          developers, project heads, and procurement leaders — real developers
          and EPC contractors, not brokers and portals. Researched fresh, verified by our team,
          up to 2,000 contacts delivered a day.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-sm leading-relaxed">
            VitalHawks builds custom lists of real estate decision-makers (founders, MDs, heads of sales, marketing and projects) at developers, builders and brokerages, led by their direct
            mobile numbers with work emails alongside, for sales teams selling
            into India, the US, UK and UAE. Every mobile number and work email is
            verified by our team, with a 100% accuracy guarantee: every wrong
            number is replaced free on paid plans, and US mobiles are checked
            against the National Do Not Call Registry. It costs ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, and you can get 10 verified
            leads built to your brief for free first.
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

      {/* The gap */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why real estate lists are usually useless
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            It seems like every real estate search drowns you in brokers, portals and consultants, while the people who actually build get buried.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Brokers drown out builders
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Most ready-made real estate lists are full of brokers, portals and consultants. We filter for companies that actually develop and
                build.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Site offices, not decision-makers
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Most listings hand you a sales-gallery number. That reaches a
                property salesperson, never the promoter or project head.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Regional developers matter
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Beyond the national names, much of the building is done by regional
                developers and contractors that large databases rarely cover
                well.
              </p>
            </div>
          </div>
        </div>
      </section>

      <WhenToCall
        layout="timeline"
        title={"When should you call a builder in India?"}
        intro={"Rain and festivals set the pace of construction. A builder's needs in August are not the same as in December."}
        heads={["When you call", "What is happening on site", "What your team can ask"]}
        rows={[
          ["October to December", "The rain is over. Work speeds up, and new projects are launched around the festivals.", "“Which project has to move fastest now?”"],
          ["January to March", "Sites are at full speed, and the financial year is closing.", "“Which material or contractor is holding up a site?”"],
          ["April to June", "Teams finish as much as they can before the rain.", "“What must be done before the monsoon starts?”"],
          ["July to September", "Rain slows the sites. There is time to plan and to buy.", "“What do you need in place before the next launch?”"],
        ]}
      />

      <FirstMinute
        layout="band"
        title={"How do you start a call with a builder?"}
        intro={"Builders think project by project. Ask about one site, not the whole company."}
        questions={[
          ["“Which project has the nearest handover date?”", "A date makes the conversation real."],
          ["“What could still delay it?”", "Material, labour, approvals or a contractor. One of these may be where you can help."],
          ["“What does each month of delay cost you?”", "Interest, penalties and unhappy buyers. Let them make the list."],
        ]}
      />

      <WhoDecides
        layout="bars"
        title={"Who decides at a real estate company?"}
        intro={"The sales office will answer you. The decision is usually made somewhere else."}
        cases={[
          ["Family-run builder", "Call the promoter or the director", "Large purchases often come to the family.", "/ceo-database", "See our CEO and founder database"],
          ["Large developer", "Call the project head and the purchase head", "The project head sets the requirement. Purchase runs the comparison.", "/procurement-head-database", "See our procurement head database"],
          ["EPC contractor", "Call the project manager or the procurement head", "They buy against a deadline, project by project."],
          ["Design or interior products", "Call the architect and the design head", "If your product is in the drawing, it is hard to replace."],
        ]}
      />

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Builders, developers and roles we cover</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Decision-maker roles
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Promoters, founders and managing directors</li>
                <li className="tick">Project heads and project directors</li>
                <li className="tick">Procurement and purchase heads</li>
                <li className="tick">Construction and site heads</li>
                <li className="tick">Design and technical heads</li>
                <li className="tick">Facility and operations heads</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Sub-sectors we know
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Residential developers and builders</li>
                <li className="tick">Commercial and retail developers</li>
                <li className="tick">EPC and infrastructure contractors</li>
                <li className="tick">Industrial and warehousing developers</li>
                <li className="tick">Township and integrated projects</li>
                <li className="tick">Facility management companies</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-8 max-w-3xl">How soon can your team start calling builders?</h2>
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

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Real estate database: your questions answered</h2>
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

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-line on-plum bg-plum p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">Which builder's next project do you want to be part of?</h2>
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
          { name: "CEO database", path: "/ceo-database" },
          { name: "CMO database", path: "/cmo-database" },
          { name: "Financial services contacts", path: "/financial-services" },
          { name: "Done-for-you lead lists", path: "/done-for-you-lead-lists" },
          { name: "Pricing", path: "/Pricing" },
        ]}
      />
    </div>
  );
}
