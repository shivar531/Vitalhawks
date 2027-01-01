import React from "react";
import Objections from "./Objections";
import WhoDecides from "./WhoDecides";
import WhenToCall from "./WhenToCall";
import SixLayerTag from "./SixLayerTag";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

const faqs = [
  {
    q: "Which marketing roles can you reach?",
    a: "CMOs, marketing directors, VPs of Marketing, marketing and brand heads, growth heads, demand-gen and performance-marketing leads, and founders who own the marketing call. You define the seniority; we build to it.",
  },
  {
    q: "Can you filter CMOs by industry and company size?",
    a: "Yes. Every list is custom-built around your ICP — industry, company size, revenue band, and geography. We can deliver CMOs at 200+ employee SaaS firms in Austin, or marketing heads at D2C brands in New York, or whatever your target is.",
  },
  {
    q: "Can you find marketing heads who work with agencies?",
    a: "We build the list by job title, industry, location and company size. Whether a company uses an agency is best asked on the call, and it makes a good opening question.",
  },
  {
    q: "Should I call the CMO or the marketing manager?",
    a: "If you want a budget approved, call the CMO. If you sell something the team will use every day, the marketing manager often feels the need first and can take it to the CMO.",
  },
  {
    q: "Can I get only consumer brands, or only B2B companies?",
    a: "Yes. Company type is one of the things we check, so tell us which kind you sell to and we leave the other out.",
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

export default function CMODatabase() {
  useSeo({
    title: "CMO Database | CMO & Marketing Head Contacts | VitalHawks",
    description:
      "Verified CMO contact lists — direct mobile numbers and work emails of CMOs and marketing heads you target. 100% accuracy guarantee, 2,000 fresh contacts a day.",
    path: "/cmo-database",
  });

  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          CMO & Marketing Head Contacts
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
            CMO database: marketing heads on their mobile, in India, the US, UK and UAE
          </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
            Marketing heads can delete an email in a second. A call at the right moment is harder to ignore.
          </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-sm leading-relaxed">
              Our team builds lists of CMOs, marketing directors, brand heads and growth heads, each with a direct mobile number and work email. You choose the industry, city and company size. Contacts in India cost ₹29 each, contacts abroad cost ₹36, and the first 10 are free.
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
        layout="table"
        title={"When does a marketing head in India have time for you?"}
        intro={"In India the marketing year leans towards the festive season. Call before the plan is final, not after the money is spent."}
        heads={["When you call", "What marketing is working on", "What your team can ask"]}
        rows={[
          ["January to March", "Next year's budget. Banks and insurers also run their tax-saving campaigns.", "“What did you pay for this year that you would not pay for again?”"],
          ["April to June", "A fresh budget, and the first plans for the festive season.", "“What has to work better this festive season than it did last time?”"],
          ["July to September", "Festive campaigns are being finished and launched.", "“What is still not ready?”"],
          ["October to December", "Campaigns are live, and then the results come in.", "“Which campaign brought customers, and which one only brought clicks?”"],
        ]}
        note={"Selling to marketing heads in the US or UK? Black Friday and Christmas shape their year in the same way."}
      />

      {/* The gap */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why marketing leaders are hard to reach directly
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            It seems like every martech vendor and agency is chasing the same inbox you are, so a generic email never gets read.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Buried under vendor pitches
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                A CMO's inbox is a graveyard of cold tool and agency pitches. A generic email joins the pile; a direct line is what actually cuts through.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Titles sprawl
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                CMO, Marketing Head, VP Marketing, Growth Head, Brand Head — generic databases conflate them and you pitch the wrong seniority.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                A fast-moving function
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Marketing leadership reorganises and rotates constantly. A list built months ago emails people who have already moved on — which is why every contact of ours is checked before delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Objections
        title={"What do you say when a marketing head works with an agency?"}
        intro={"Most of them do. That does not close the door. It tells you what to ask about."}
        who="The marketing head"
        pairs={[
          ["“Our agency handles this.”", "“What do you wish they would do without being asked?”"],
          ["“We tried this, and it did not work.”", "“What were you hoping to see, and by when?”"],
          ["“The budget is already planned.”", "“Which line in the plan are you least sure about?”"],
          ["“Share your portfolio.”", "“I will. Which result would you like to see in it?”"],
        ]}
      />

      <WhoDecides
        layout="bars"
        title={"Who controls the marketing budget?"}
        intro={"The person who likes your idea and the person who pays for it are not always the same."}
        cases={[
          ["Consumer brand", "Call the CMO or the brand head", "The brand head often runs the campaign. The CMO approves the larger spending."],
          ["B2B company", "Call the marketing head and the sales head", "Marketing is measured on leads, so the sales head has a say.", "/sales-head-database", "See our sales head database"],
          ["Startup", "Call the head of growth or a co-founder", "Growth teams test quickly and drop quickly. Offer them a small first step.", "/ceo-database", "See our CEO and founder database"],
          ["Company that works through an agency", "Call the marketing manager", "They manage the agency every week and know what is missing."],
        ]}
      />

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Marketing leaders and industries we cover</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Marketing roles we cover
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">CMOs and Chief Marketing Officers</li>
                <li className="tick">Marketing directors and VPs of Marketing</li>
                <li className="tick">Marketing, brand and growth heads</li>
                <li className="tick">Digital and performance marketing leads</li>
                <li className="tick">Demand generation and content heads</li>
                <li className="tick">Founders who own the marketing call</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Where we find them
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">SaaS, technology and IT services</li>
                <li className="tick">D2C, e-commerce and consumer brands</li>
                <li className="tick">BFSI, fintech and financial services</li>
                <li className="tick">Healthcare and pharma</li>
                <li className="tick">Real estate and education</li>
                <li className="tick">Mid-sized companies beyond the major cities</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">CMO database: your questions answered</h2>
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
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">Which brand's marketing head do you want to reach first?</h2>
            <p className="mt-2 text-soft text-base leading-relaxed">
                Name the kind of brand you sell to. We will send 10 marketing heads for you to call, free.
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
          { name: "Sales head database", path: "/sales-head-database" },
          { name: "CEO database", path: "/ceo-database" },
          { name: "SaaS company database", path: "/saas-companies-database" },
          { name: "Ecommerce & D2C brands database", path: "/ecommerce-database" },
          { name: "Pricing", path: "/Pricing" },
        ]}
      />
    </div>
  );
}
