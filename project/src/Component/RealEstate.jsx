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
    q: "Can I get only residential or only commercial developers?",
    a: "Yes. Choose residential, commercial, industrial or township developers, and we check each company's work before adding it.",
  },
  {
    q: "Can you include interior firms and architects?",
    a: "Yes, if you want them. They are a separate company type, so tell us and we add them as their own group.",
  },
  {
    q: "Can I get builders in one city only?",
    a: "Yes. You can order one city first and add another whenever your team is ready.",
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
            Real estate database: builders and developers in India, the US, UK and UAE
          </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
            Search for real estate companies and you get brokers. Your product needs the people who build.
          </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-sm leading-relaxed">
              This list covers promoters, directors, project heads, purchase heads and sales heads at builders, developers and EPC contractors. Brokers are left out unless you ask for them. Direct mobile and work email with every name, at ₹29 in India and ₹36 abroad. Start with 10 free contacts.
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
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">Which builder's next project do you want to be part of?</h2>
            <p className="mt-2 text-soft text-base leading-relaxed">
                Name a city. We will send 10 builders from it for your team to call, free.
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
