import React from "react";
import WhoDecides from "./WhoDecides";
import WhenToCall from "./WhenToCall";
import FirstMinute from "./FirstMinute";
import SixLayerTag from "./SixLayerTag";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "Which manufacturing roles can you reach?",
    a: "Plant heads and production heads, operations directors, quality heads and QA/QC managers, R&D and engineering heads, maintenance and EHS heads, and founders or managing directors. We build to the roles you name, including technical decision-makers who rarely sit in generic databases.",
  },
  {
    q: "Which manufacturing sub-sectors do you cover?",
    a: "Industrial machinery and equipment, electrical and electronics, automotive components, metals and fabrication, plastics and polymers, chemicals, packaging, textiles, and FMCG and food processing, including mid-sized manufacturers outside the big industrial hubs. For drug makers see our pharmaceutical database; for buying teams see our procurement head database.",
  },
  {
    q: "Can I choose factories by what they make?",
    a: "Yes. Tell us the product, such as auto parts, plastics, chemicals or textiles, and we look only for companies that make it.",
  },
  {
    q: "Can you leave out traders and dealers?",
    a: "Yes. Company type and exclusions are both part of our 6 layers of verification, so traders can be kept off the list.",
  },
  {
    q: "Can I get factories in one industrial area?",
    a: "Yes. Give us the area, city or state. We look for factories there that match the product and size you need.",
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
  { to: "/pharmaceutical-database", label: "Pharmaceutical database" },
  { to: "/procurement-head-database", label: "Procurement head database" },
  { to: "/logistics-database", label: "Logistics database" },
  { to: "/coo-database", label: "COO database" },
  { to: "/ceo-database", label: "CEO database" },
  { to: "/b2b-lead-list-pricing", label: "B2B lead list pricing" },
  { to: "/Pricing", label: "Pricing" },
];

export default function Manufacturing() {
  useSeo({
    title: "Manufacturing Database | Direct Mobiles of Plant Heads",
    description:
      "Direct mobile numbers of plant, operations and quality heads at Indian, US, UK and UAE manufacturers, verified by our team. 10 free leads, then from ₹24 a lead.",
    path: "/manufacturing-database",
  });


  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          Manufacturing
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
            Manufacturing companies database: plant heads and owners in India, the US, UK and UAE
          </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
            Two factories on the same road can have completely different people signing the order. The list has to know which one.
          </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-sm leading-relaxed">
              Our team builds contact lists of manufacturing companies with the person you need in each one: the owner, plant head, quality head, maintenance head or purchase head. Every contact has a direct mobile number and email. From ₹29 in India and ₹36 abroad, and 10 are free.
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
            Why manufacturing is hard to reach
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            It sounds like the people who decide in manufacturing are the hardest to find in any database, and the easiest to reach once you have the right number.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Technical leaders aren't online
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Plant and quality heads spend their day on the shop floor, not on a
                profile page. Databases built by scraping the internet simply
                don't have them.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                The name is right, the number is not
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Plant heads move between plants and companies. An old list keeps the name and gives your team a number that no longer reaches them.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Beyond the big hubs
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Manufacturing sits in industrial belts and smaller
                cities. Coverage in global tools thins out fast outside the
                big hubs — that's where our researchers dig in.
              </p>
            </div>
          </div>
        </div>
      </section>

      <WhoDecides
        layout="rows"
        title={"Who decides in a factory?"}
        intro={"The title depends on what is being bought, and on whether the owner still walks the shop floor."}
        cases={[
          ["Owner-run factory", "Call the managing director", "The owner often approves everything, from a machine to a chemical.", "/ceo-database", "See our CEO and founder database"],
          ["Production machines and automation", "Call the plant head", "They ask for the machine. Finance and the director approve it.", "/coo-database", "See our COO database"],
          ["Testing, inspection and certification", "Call the quality head", "They answer to the customer when a part is rejected."],
          ["Company with several plants", "Call the operations head at head office", "One approval there can open every plant."],
        ]}
      />

      <WhenToCall
        layout="table"
        title={"When is the right time to call a plant in India?"}
        intro={"A plant has its own calendar: budgets, new projects, festive orders and the year-end push."}
        heads={["When you call", "What the plant is busy with", "What your team can ask"]}
        rows={[
          ["January to March", "Year-end dispatches, and next year's equipment budget.", "“Which machine or line is on next year's budget?”"],
          ["April to June", "The new budget opens, and projects begin.", "“What is the first project on this year's plan?”"],
          ["July to September", "Production builds up for festive demand.", "“Which line is running at its limit?”"],
          ["October to December", "Festive orders go out, and the plant reviews its year so far.", "“What stopped production most often this year?”"],
        ]}
      />

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Factory roles and sectors we cover</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Decision-maker roles
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Plant heads and production heads</li>
                <li className="tick">Operations directors and VPs of manufacturing</li>
                <li className="tick">Quality heads, QA and QC managers</li>
                <li className="tick">R&amp;D, engineering and product development heads</li>
                <li className="tick">Maintenance and EHS heads</li>
                <li className="tick">Founders and managing directors</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Sub-sectors we know
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Industrial machinery and equipment</li>
                <li className="tick">Electrical equipment and electronics</li>
                <li className="tick">Automotive components, metals and fabrication</li>
                <li className="tick">Plastics, polymers and packaging</li>
                <li className="tick">Chemicals and specialty chemicals</li>
                <li className="tick">Textiles, FMCG and food processing</li>
              </ul>
              <p className="mt-4 text-mute text-xs leading-relaxed">
                Selling to drug makers? See the{" "}
                <Link to="/pharmaceutical-database" className="text-accent underline">
                  pharmaceutical database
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

      <FirstMinute
        layout="band"
        title={"What do you ask a plant head first?"}
        intro={"Plant heads talk about output, downtime and rejection. Use the same words."}
        questions={[
          ["“Which line do you worry about most?”", "Start on the shop floor, not with your company."],
          ["“How many hours did it stop last month?”", "Hours turn into a cost very quickly."],
          ["“Which customer's order was late because of it?”", "A late order is remembered. It is also the reason to act now."],
        ]}
      />

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Manufacturing database: your questions answered</h2>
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
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">Which plant head do you want on the phone this week?</h2>
            <p className="mt-2 text-soft text-base leading-relaxed">
                Name one product and one city. We will send 10 factory contacts to try, free.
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
