import RelatedGuides from "./RelatedGuides";
import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "How can I find the contact number of a company owner, founder or director?",
    a: "Company websites usually show one office number, and founder profiles rarely show a mobile. You can search name by name in a data tool, or send us the companies you want. We find the founder, co-founder or director at each one, along with their direct mobile number.",
  },
  {
    q: "How do I get a CEO's direct mobile number?",
    a: "The office line usually ends with reception or an assistant, and many data tools label any work phone as 'direct'. VitalHawks finds the direct mobile numbers of the CEOs and founders at the companies you choose, and a person checks each one before you get it.",
  },
  {
    q: "How much does a CEO or founder's mobile number cost?",
    a: "₹29 per contact in India, ₹26 at 5,000 contacts and ₹24 at 10,000. Outside India it is ₹36 (about $0.40). That covers the direct mobile number, name, title, company, LinkedIn profile and work email. It is a one-off purchase: no seats, no subscription, and you keep the file.",
  },
  {
    q: "Should I call the CEO or the founder?",
    a: "In a company run by its owner, the founder or managing director usually decides, whatever the title says. In a larger company with a hired CEO, the CEO sets direction and a department head often runs the purchase. Tell us the company size you sell to and we match the title to it.",
  },
  {
    q: "Can I get co-founders, directors and department heads at the same company?",
    a: "Yes. Tell us which roles you want at each company: founder, co-founder, director, or the heads of sales, marketing, finance or HR. Each person comes with their own direct mobile number and is priced as one contact.",
  },
  {
    q: "How do you check that the number is really the CEO's?",
    a: "A person checks each contact before delivery: that the CEO or founder is still in the role, and that the mobile number belongs to them. US mobile numbers are also checked against the National Do Not Call Registry.",
  },
  {
    q: "What if a founder's number turns out to be wrong?",
    a: "Tell us which one. On paid plans, every wrong mobile number is replaced free within 48 hours.",
  },
  {
    q: "Can I choose founders by industry, company size and city?",
    a: "Yes. You tell us the industry, company size, location and titles, and we build the list to that. For example, founders of 50 to 200 employee manufacturers in Ahmedabad, or SaaS CEOs in Bengaluru.",
  },
  {
    q: "Do you provide CEO and founder numbers outside India too?",
    a: "Yes. We build lists for the US, UK and UAE as well as India, with the same person-checked direct mobile numbers. Contacts outside India cost ₹36 each (about $0.40), ₹34 at 5,000 and ₹32 at 10,000. For another country, tell us which one and we will confirm before you order.",
  },
  {
    q: "How fast can I get CEO and founder numbers?",
    a: "1,000 contacts within a day, 5,000 in about 3 days and 10,000 in about 5 days. Each one is researched fresh for your order, not pulled from an old database.",
  },
  {
    q: "Is the data handled compliantly?",
    a: "Our Privacy Policy explains how we handle personal data under India's DPDP Act, GDPR, UK GDPR and CCPA. We honor opt-out and deletion requests, and US mobile numbers are scrubbed against the National Do Not Call Registry.",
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

// Prices match the Pricing page. INR only, so Google reads one clear currency.
const offer = (name, price) => ({
  "@type": "Offer",
  name,
  price,
  priceCurrency: "INR",
  url: "https://www.vitalhawks.com/ceo-database",
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "CEO and founder direct mobile numbers",
  serviceType: "B2B contact data",
  description:
    "Direct mobile numbers of CEOs, founders and managing directors, built to the buyer's industry, company size and location, and checked by a person before delivery.",
  url: "https://www.vitalhawks.com/ceo-database",
  provider: { "@type": "Organization", name: "VitalHawks", url: "https://www.vitalhawks.com/" },
  areaServed: ["India", "United States", "United Kingdom", "United Arab Emirates"],
  offers: [
    offer("India CEO or founder contact, 1,000 pack, price per contact", "29"),
    offer("India CEO or founder contact, 5,000 pack, price per contact", "26"),
    offer("India CEO or founder contact, 10,000 pack, price per contact", "24"),
    offer("International CEO or founder contact, 1,000 pack, price per contact", "36"),
    offer("International CEO or founder contact, 5,000 pack, price per contact", "34"),
    offer("International CEO or founder contact, 10,000 pack, price per contact", "32"),
  ],
};

const included = [
  ["Direct mobile number", "Their own mobile, not the office line or an assistant"],
  ["Name and exact title", "CEO, founder, co-founder, managing director or promoter"],
  ["Company", "Name, industry, size and city"],
  ["LinkedIn profile", "So your team can see who they are calling"],
  ["Work email", "Comes with every contact, for the follow-up after your call"],
];

const prices = [
  ["1,000 contacts", "₹29 each", "₹36 each (about $0.40)"],
  ["5,000 contacts", "₹26 each", "₹34 each (about $0.38)"],
  ["10,000 contacts", "₹24 each", "₹32 each (about $0.36)"],
];

export default function CEODatabase() {
  useSeo({
    title: "CEO Database India: Founder Mobile Numbers | VitalHawks",
    description:
      "Direct contact numbers of CEOs, founders and directors in India, checked by a person. US, UK and UAE too. Wrong numbers replaced free. From ₹24, 10 free.",
    path: "/ceo-database",
  });


  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <p className="text-sm text-accent mb-4 ">
          CEO and founder mobile numbers
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          CEO database for India, with founders' mobile numbers
        </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
          When your reps call a founder, how often do they get the founder, and how often an assistant? One real conversation with the person who decides can save weeks of chasing. It starts with their own mobile number.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-base leading-relaxed">
            VitalHawks provides the direct contact numbers of CEOs, founders, co-founders and company directors across India, and also in the US, UK and UAE. Each number is checked by a person before delivery, and wrong numbers are replaced free within 48 hours on paid plans. It costs ₹29 per contact in India and ₹36 (about $0.40) elsewhere, and the first 10 are free.
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-center gap-4">
          <Link
            to="/SampleList"
            className="px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
          >
            Get 10 free CEO mobile numbers
          </Link>
          <Link
            to="/Pricing"
            className="px-6 py-3 rounded-lg border border-line text-sm font-medium text-ink hover:bg-surface transition"
          >
            See pricing
          </Link>
        </div>
        <p className="mt-6 text-soft text-sm">
          <span className="font-semibold text-ink">100,000+</span> CEOs and managing directors and{" "}
          <span className="font-semibold text-ink">85,000+</span> founders and co-founders delivered in the last 12 months
        </p>
      </section>

      {/* What you get + price */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
              What contact details you get
            </h2>
            <div className="rounded-2xl border border-line overflow-hidden">
              <table className="w-full text-left text-sm">
                <tbody>
                  {included.map(([item, note], i) => (
                    <tr key={item} className={i ? "border-t border-line" : "bg-tint"}>
                      <th scope="row" className="p-4 font-semibold align-top w-2/5">{item}</th>
                      <td className="p-4 text-soft">{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
              What a CEO mobile number costs
            </h2>
            <div className="rounded-2xl border border-line overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-tint">
                  <tr>
                    <th scope="col" className="p-4 font-semibold">Order size</th>
                    <th scope="col" className="p-4 font-semibold">India</th>
                    <th scope="col" className="p-4 font-semibold">Outside India</th>
                  </tr>
                </thead>
                <tbody>
                  {prices.map(([pack, india, intl]) => (
                    <tr key={pack} className="border-t border-line text-soft">
                      <th scope="row" className="p-4 font-medium text-ink">{pack}</th>
                      <td className="p-4">{india}</td>
                      <td className="p-4">{intl}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-soft text-sm leading-relaxed">
              No seats, no credits, no annual contract. See the{" "}
              <Link to="/Pricing" className="text-accent underline">full pricing</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* The gap */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why is a founder so hard to get on the phone?
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            It sounds like you already know the founder signs off on most purchases in a mid-market company. The hard part is reaching them before a competitor does.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                The real decision-maker
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                In owner-run companies the promoter decides, not a committee. One right mobile number puts your team in front of the person who can say yes.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Impossible to reach cold
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Founders rarely pick up the office line. Without their own mobile number, your team is talking to someone who can't decide.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Owner-run, not listed
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                The mid-market is full of profitable owner-run companies that big databases barely cover. Those are exactly the ones our researchers dig into.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
            Who we help you reach
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Leadership roles we cover
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">CEOs and Chief Executive Officers</li>
                <li className="tick">Founders and co-founders</li>
                <li className="tick">Managing directors and promoters</li>
                <li className="tick">Business heads and country heads</li>
                <li className="tick">Directors and board members</li>
                <li className="tick">Partners at firms and practices</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Where we find them
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Manufacturing and industrial companies</li>
                <li className="tick">IT services, SaaS and technology</li>
                <li className="tick">Financial services and insurance</li>
                <li className="tick">Healthcare and pharma</li>
                <li className="tick">Real estate and construction</li>
                <li className="tick">Owner-run mid-market firms</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-sm text-accent mb-4">
            Built for scale
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6 max-w-3xl">
            Built for volume: up to 2,000 fresh contacts a day.
          </h2>
          <p className="text-soft max-w-3xl mb-8 leading-relaxed">
            When a leading marketplace needed verified contacts delivered
            continuously, at volume, we delivered 500–600 human-verified contacts
            every working day for three consecutive weeks — with no drop in
            accuracy from day one to day twenty-one. Whether you need one
            targeted list of founders or sustained delivery across an entire market, the process is the same.
          </p>

          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">500–600</p>
              <p className="text-xs text-mute mt-1">
                a day for a marketplace, 3 weeks straight
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">100%</p>
              <p className="text-xs text-mute mt-1">
                accuracy guarantee — wrong mobiles replaced free
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">
                2,000
              </p>
              <p className="text-xs text-mute mt-1">
                fresh contacts delivered a day
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">Human</p>
              <p className="text-xs text-mute mt-1">
                verified, every batch
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
            Common questions
          </h2>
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
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-line on-plum bg-plum p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">
              Would it be a bad idea to call 10 founders from your own target list first?
            </h2>
            <p className="mt-2 text-soft text-base leading-relaxed">
              Tell us who you sell to. We send 10 CEO or founder mobile numbers for free, so your team can call them and judge for themselves before you pay anything.
            </p>
          </div>
          <div className="relative z-10 mt-2 md:mt-0 shrink-0">
            <Link
              to="/SampleList"
              className="inline-block px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
            >
              Get 10 free CEO mobile numbers
            </Link>
          </div>
        </div>
      </section>
      <RelatedGuides
        heading="Related lists"
        links={[
          { name: "CXO database India", path: "/cxo-database-india" },
          { name: "Company database India", path: "/company-database-india" },
          { name: "CFO direct mobile numbers", path: "/cfo-database" },
          { name: "COO database", path: "/coo-database" },
          { name: "Sales head database", path: "/sales-head-database" },
          { name: "HR director database", path: "/hr-director-database" },
          { name: "Done-for-you lead lists", path: "/done-for-you-lead-lists" },
          { name: "ZoomInfo alternative", path: "/zoominfo-alternative" },
          { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
          { name: "How to find executive phone numbers", path: "/executive-mobile-numbers" },
          { name: "Pricing", path: "/Pricing" },
        ]}
      />
    </div>
  );
}
