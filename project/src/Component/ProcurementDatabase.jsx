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
    q: "Which procurement roles can you reach?",
    a: "Procurement heads and CPOs, purchase managers, supply chain and sourcing heads, materials and stores heads, vendor management leaders, and category managers. You define the roles; we build to them.",
  },
  {
    q: "Can you filter procurement heads by industry and company size?",
    a: "Yes. Every list is custom-built around your ICP — industry, company size, and geography. We can deliver purchase heads at pharma plants in New Jersey, or hospital procurement heads across a region, depending on your target.",
  },
  {
    q: "Can I get the purchase head for one category, such as packaging?",
    a: "Large companies often divide purchasing by category. Tell us yours, and where the company has a separate buyer for it, we look for that person first.",
  },
  {
    q: "Can you find purchase heads at one factory, not head office?",
    a: "Yes. Give us the plant location and we search for the person buying for that site.",
  },
  {
    q: "Does the list cover government buyers?",
    a: "No. We do not provide contact numbers for government bodies. We cover private companies, large groups and family businesses.",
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

export default function ProcurementDatabase() {
  useSeo({
    title: "Procurement Head Database | Purchase Contacts | VitalHawks",
    description:
      "Verified procurement contact lists — direct mobile numbers and work emails of procurement and purchase heads at companies you target. 100% accuracy guarantee.",
    path: "/procurement-head-database",
  });


  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          Procurement Contacts
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
            Procurement head database: purchase managers in India, the US, UK and UAE
          </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
            If procurement hears your name for the first time in a price comparison, you are already just a number in a column.
          </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-sm leading-relaxed">
              We provide the direct mobile numbers and work emails of procurement heads, purchase managers, sourcing heads and supply chain heads. Tell our team what you supply, and we look for the people who buy it. Each contact costs ₹29 in India or ₹36 abroad. Try 10 free.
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

      <WhenToCall
        layout="timeline"
        title={"At what stage should your team call procurement?"}
        intro={"By the time a request for quotation reaches you, someone else may have helped to write it. The earlier you call, the less the talk is about price."}
        heads={["Stage of the purchase", "What procurement is doing", "What your team can ask"]}
        rows={[
          ["Before the requirement is written", "Finding out what the plant or department needs.", "“What would you change about what you buy today?”"],
          ["While quotes are being compared", "Putting price, delivery and terms side by side.", "“Apart from price, what will decide this?”"],
          ["When a contract is up for renewal", "Choosing between the known supplier and a better one.", "“What would make you look at someone new this time?”"],
          ["January to March in India", "Settling rate contracts for the new financial year.", "“Which rate contracts are you reviewing for April?”"],
        ]}
      />

      <FirstMinute
        layout="columns"
        title={"What do you say to a procurement head who only asks for your price?"}
        intro={"Give the price when it is time. First, find out what the current supplier is really costing them."}
        questions={[
          ["“What made you choose the supplier you have now?”", "It shows what they value besides price."],
          ["“Where have they let you down since then?”", "Late deliveries and rejected lots never appear in a quote."],
          ["“What does one late delivery cost your company?”", "Compare your price with that number, not with another quote."],
        ]}
      />

      <WhoDecides
        layout="rows"
        title={"Does procurement choose, or only negotiate?"}
        intro={"It depends on what you sell. Find out first, or you may discuss price with someone who cannot choose you."}
        cases={[
          ["Raw material and components", "Call the purchase head and the quality head", "Purchase agrees the price. Quality can stop the order."],
          ["Machines and equipment", "Call the plant head first", "The plant writes the requirement. Procurement joins to negotiate.", "/coo-database", "See our COO database"],
          ["Services and contracts", "Call the department that uses the service", "Procurement checks the terms once the department has chosen."],
          ["Office supplies and travel", "Call the admin or purchase manager", "One person often looks after the whole category."],
        ]}
      />

      {/* The gap */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why procurement contacts decide your deal
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            It sounds like procurement is where your deals live or die, and it is the function generic databases map worst.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                The gate you must pass
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                No matter who champions your product internally, procurement signs the order. Not being on their radar means not being in the deal.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Buried in the org chart
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Purchase heads rarely have a public profile or a listed number. Most lists give a shared purchase inbox instead of a person.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Category-specific owners
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Large companies split procurement by category — raw materials, capex, IT, services. Reaching the wrong one wastes the entire pitch.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Objections
        title={"How do you reply to “someone else is cheaper”?"}
        intro={"Procurement will always ask about price. A good reply makes the comparison fair."}
        who="Procurement"
        pairs={[
          ["“Someone else is cheaper.”", "“Is everything else the same, including delivery and rejections?”"],
          ["“Send your best price.”", "“I will. What else are we being compared on?”"],
          ["“You are not on our vendor list.”", "“What does a new vendor have to show to be added?”"],
          ["“We have just signed a contract.”", "“Good to know. What would make you review it before it ends?”"],
        ]}
      />

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Purchase leaders and industries we cover</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Procurement roles we cover
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Procurement heads and CPOs</li>
                <li className="tick">Purchase managers and purchase heads</li>
                <li className="tick">Supply chain and sourcing heads</li>
                <li className="tick">Materials and stores heads</li>
                <li className="tick">Vendor management leaders</li>
                <li className="tick">Category and commodity managers</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Where we find them
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Manufacturing and industrial companies</li>
                <li className="tick">Pharma and chemicals</li>
                <li className="tick">Hospitals and healthcare groups</li>
                <li className="tick">Real estate, EPC and infrastructure</li>
                <li className="tick">IT and enterprise technology</li>
                <li className="tick">Retail, FMCG and logistics</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Procurement database: your questions answered</h2>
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
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">Whose vendor list do you want to be on?</h2>
            <p className="mt-2 text-soft text-base leading-relaxed">
                Tell us what you supply. We will find 10 people who buy it, free.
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
          { name: "Manufacturing database", path: "/manufacturing-database" },
          { name: "Logistics database", path: "/logistics-database" },
          { name: "COO database", path: "/coo-database" },
          { name: "Pharma database", path: "/pharmaceutical-database" },
          { name: "Pricing", path: "/Pricing" },
        ]}
      />
    </div>
  );
}
