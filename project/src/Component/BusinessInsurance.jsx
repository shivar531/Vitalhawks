import React from "react";
import WhenToCall from "./WhenToCall";
import FirstMinute from "./FirstMinute";
import WhoDecides from "./WhoDecides";
import SixLayerTag from "./SixLayerTag";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

const faqs = [
  {
    q: "Which insurance roles can you reach?",
    a: "Founders and directors, branch and agency heads, sales and distribution heads, underwriting and claims leaders, operations heads, and channel partners — across insurers, brokers, agencies, InsurTech platforms, and TPAs. You define the roles and geography; we build the list around them.",
  },
  {
    q: "Can I get brokers and insurers as separate lists?",
    a: "Yes, and we recommend it. A broker's director and an insurer's department head need different calls.",
  },
  {
    q: "I sell insurance to companies. Is this the right page?",
    a: "No. For that you need the CFO, HR head or founder of the companies you want to insure. See our business insurance leads page.",
  },
  {
    q: "Can I order new insurance contacts every month?",
    a: "Yes. We can deliver every week, every 2 weeks or every month, and we check each delivery against the earlier ones so no contact is repeated.",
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

export default function BusinessInsurance() {
  useSeo({
    title: "B2B Contact Data for Insurance Companies | VitalHawks",
    description:
      "Verified contact lists for insurance sales teams — direct mobiles and work emails of decision-makers at insurers, brokers and InsurTech. 100% accuracy guarantee, from ₹24 a lead.",
    path: "/insurance-contact-data",
  });


  return (
    <div className="relative bg-page text-ink overflow-hidden">
      {/* Background Glow */}

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          Insurance
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
            Insurance industry contact data: insurers and brokers in India, the US, UK and UAE
          </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
            Selling to insurers is slow when you begin with the wrong department.
          </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-sm leading-relaxed">
              VitalHawks gives you the direct mobile numbers and work emails of distribution, partnership, claims, underwriting and technology heads at insurers, brokers and InsurTech companies. Choose life, health, motor or general insurance. India contacts are ₹29, international ones ₹36, and 10 are free.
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
        title={"Who decides at an insurer, and who decides at a broker?"}
        intro={"They sell the same policies, but they buy very differently."}
        cases={[
          ["Insurance company", "Call the head of the function you serve", "Claims, distribution and technology are run as separate departments."],
          ["Insurance broker", "Call the principal officer or a director", "A smaller team, so the decision is closer to the person you call.", "/ceo-database", "See our CEO and founder database"],
          ["Corporate agency or bank partner", "Call the insurance head at the bank", "They manage the insurer relationships and the sales target."],
          ["InsurTech company", "Call a founder or the product head", "They compare you with building it themselves."],
        ]}
      />

      <WhenToCall
        layout="timeline"
        title={"When are insurers and brokers in India open to a call?"}
        intro={"Insurance has its own seasons. Match your call to the season, and you are talking about this month's problem."}
        heads={["When you call", "What the insurance team is busy with", "What your team can ask"]}
        rows={[
          ["January to March", "The tax-saving months, when many people buy policies.", "“Which product has to sell before 31 March?”"],
          ["April to June", "New targets, and many corporate policies up for renewal.", "“Which corporate clients are you worried about losing at renewal?”"],
          ["July to September", "The monsoon brings more motor and health claims.", "“What slows a claim down in these months?”"],
          ["October to December", "Festive vehicle sales, and preparing for the tax-saving months.", "“What has to be ready before January?”"],
        ]}
      />

      {/* Why us */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
            Why insurance teams work with us
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-xl font-semibold text-accent mb-2">
                Mobile-first
              </p>
              <p className="text-soft text-sm leading-relaxed">
                Every contact comes with a direct mobile number, so your team can speak to the person who decides.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-xl font-semibold text-accent mb-2">
                Verified by our team
              </p>
              <p className="text-soft text-sm leading-relaxed">
                Built on our own research platform and checked by our team
                before delivery. Not a database export.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-xl font-semibold text-accent mb-2">
                2,000 a day
              </p>
              <p className="text-soft text-sm leading-relaxed">
                Every list is researched fresh for your order, up to 2,000 contacts
                a day. 1,000 leads arrive within a day.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-xl font-semibold text-accent mb-2">
                100% guarantee
              </p>
              <p className="text-soft text-sm leading-relaxed">
                Every wrong number is replaced free within 48 hours. In writing,
                on every order.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who we reach */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">Insurance roles and companies we cover</h2>
          <p className="text-soft max-w-2xl mb-10">
            From distribution to claims, these are the people our team finds for you at insurers, brokers and InsurTech companies.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Insurers & TPAs
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Distribution heads, branch and regional heads, underwriting and
                claims leaders, operations and technology decision-makers.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Brokers & agencies
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Founders, principals, agency heads, and channel leaders —
                including firms outside the major cities that most global databases
                miss entirely.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                InsurTech platforms
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Founders, growth and partnership heads, product and technology
                leaders at insurance marketplaces and platforms.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FirstMinute
        layout="columns"
        title={"What do you say to a decision-maker at an insurer?"}
        intro={"They have heard every kind of product pitch. Ask about their growth first."}
        questions={[
          ["“Which product do you most want to grow this year?”", "People like to talk about what they are building."],
          ["“What stands in the way today: leads, partners or service?”", "They choose the problem, so you do not have to guess."],
          ["“If that is not solved in time, what happens to this year's target?”", "Their answer tells you how urgent it is."],
        ]}
      />

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Insurance contact data: your questions answered</h2>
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
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">Which insurer or broker do you want to reach first?</h2>
            <p className="mt-2 text-soft text-base leading-relaxed">
                Tell us which insurance team you help. We will find 10 people who lead one, free.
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
          { name: "Business insurance leads", path: "/business-insurance-leads" },
          { name: "Financial services contacts", path: "/financial-services" },
          { name: "CFO database", path: "/cfo-database" },
          { name: "CEO database", path: "/ceo-database" },
          { name: "Done-for-you lead lists", path: "/done-for-you-lead-lists" },
          { name: "Pricing", path: "/Pricing" },
        ]}
      />
    </div>
  );
}
