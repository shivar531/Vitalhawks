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
    q: "Which marketing roles can you reach?",
    a: "CMOs, marketing directors, VPs of Marketing, marketing and brand heads, growth heads, demand-gen and performance-marketing leads, and founders who own the marketing call. You define the seniority; we build to it.",
  },
  {
    q: "Can you filter CMOs by industry and company size?",
    a: "Yes. Every list is custom-built around your ICP — industry, company size, revenue band, and geography. We can deliver CMOs at 200+ employee SaaS firms in Austin, or marketing heads at D2C brands in New York, or whatever your target is.",
  },
  {
    q: "Do you provide direct mobile numbers?",
    a: "Yes. Direct mobile numbers plus verified work emails on every contact. With marketing leaders drowning in vendor email, a mobile number is often the only channel that gets a real response.",
  },
  {
    q: "How fast can we get a list?",
    a: "Send us your brief and we deliver up to 2,000 fresh contacts a day: 1,000 leads within a day, 5,000 in about 3 days and 10,000 in about 5 days. Every contact is researched fresh for your order, not pulled from an old database.",
  },
  {
    q: "How accurate is the data?",
    a: "Every contact is built on our own research platform and verified by our team before it reaches you — not exported from a stale database. Every list comes with a 100% accuracy guarantee: every wrong number is replaced free within 48 hours.",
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
          CMO database,
          <br />
          <span className="">
            for India, US, UK & UAE, built to your ICP.
          </span>
        </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
          Is your outreach to marketing leaders disappearing without a reply? Direct mobile numbers and verified work emails of CMOs, marketing directors, and marketing heads across the companies you target — filtered by industry, company size, and geography. Verified by our team, with up to 2,000 fresh contacts delivered a day.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-sm leading-relaxed">
            VitalHawks builds custom lists of CMOs, marketing heads, VPs of Marketing and growth and brand leaders, led by their direct
            mobile numbers with work emails alongside, for sales teams selling
            into India, the US, UK and UAE. Every mobile number and work email is
            verified by our team and backed by a 100% accuracy guarantee: every wrong mobile number is replaced free within 48 hours on paid plans, and US mobiles are checked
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

      <FirstMinute
        layout="columns"
        title={"What do you ask a marketing head before you pitch?"}
        intro={"Marketing heads write pitches for a living, so they notice one at once. A good question gets further."}
        questions={[
          ["“Which channel brings you the customers you want more of?”", "Start with what works. People enjoy talking about it."],
          ["“What stops you from getting more of them?”", "Budget, team or agency: the real problem comes out here."],
          ["“If that stays the same this year, what does it do to your target?”", "Now the problem has a number and a date."],
        ]}
      />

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

      {/* Proof */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-8 max-w-3xl">How soon can your team start calling marketing heads?</h2>
          <p className="text-soft max-w-3xl mb-8 text-lg leading-relaxed">We usually deliver 2,000 contacts in 24 hours. Every one is verified by our team first.</p>

          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">100%</p>
              <p className="text-xs text-mute mt-1">accuracy guarantee — wrong numbers replaced free</p>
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
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-line on-plum bg-plum p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">Which brand's marketing head do you want to reach first?</h2>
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
