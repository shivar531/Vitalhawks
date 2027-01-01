import React from "react";
import SixLayerTag from "./SixLayerTag";
import SixLayers from "./SixLayers";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

const faqs = [
  {
    q: "How do I get a CFO's direct mobile number?",
    a: "VitalHawks finds the direct mobile numbers of the CFOs at the companies you choose, and our team verifies each one before delivery.",
  },
  {
    q: "How do I find the CFO of a company?",
    a: "Check the leadership page on the company website, its annual report if it is listed, or LinkedIn. That gives you the name. It rarely gives you a number you can call, and smaller companies often have a finance head instead of a CFO. Send us the companies you want and we find the right finance decision-maker and their direct mobile number.",
  },
  {
    q: "How much does a CFO's mobile number cost?",
    a: "₹29 per CFO for contacts in India, ₹26 at 5,000 contacts and ₹24 at 10,000. Outside India it is ₹36 (about $0.40). That covers the direct mobile number, name, title, company, LinkedIn profile and work email. There are no seats, credits or annual contract.",
  },
  {
    q: "Should I call the CFO or the finance head first?",
    a: "It depends on who feels the problem you solve. For a decision about funding, large contracts or company-wide risk, start with the CFO. For day-to-day work such as payments, reporting or tax, the finance head or controller often knows the problem better and can bring the CFO in. In smaller companies the founder or MD may decide.",
  },
  {
    q: "Can I get a CFO list made for exactly what I need?",
    a: "Yes. Every list is built as per your requirements: location, job title, industry, company size and how many people you want per company. For example, CFOs of manufacturers with 200 or more employees in Pune, finance heads at lenders in Mumbai, or CFOs of IT companies in Bengaluru.",
  },
  {
    q: "Does the CFO list include emails as well as phone numbers?",
    a: "Yes. Each contact is built around the CFO's direct mobile number, and their verified work email comes with it at no extra cost. Your team can call first and email after.",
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
  url: "https://www.vitalhawks.com/cfo-database",
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "CFO direct mobile numbers",
  serviceType: "B2B contact data",
  description:
    "Direct mobile numbers of CFOs and finance heads, built to the buyer's industry, company size and location, and verified by our team before delivery.",
  url: "https://www.vitalhawks.com/cfo-database",
  provider: { "@type": "Organization", name: "VitalHawks", url: "https://www.vitalhawks.com/" },
  areaServed: ["India", "United States", "United Kingdom", "United Arab Emirates"],
  offers: [
    offer("India CFO contact, 1,000 pack, price per contact", "29"),
    offer("India CFO contact, 5,000 pack, price per contact", "26"),
    offer("India CFO contact, 10,000 pack, price per contact", "24"),
    offer("International CFO contact, 1,000 pack, price per contact", "36"),
    offer("International CFO contact, 5,000 pack, price per contact", "34"),
    offer("International CFO contact, 10,000 pack, price per contact", "32"),
  ],
};

const included = [
  ["Contact details", "CFO direct business contact: mobile number and work email address."],
  ["Name and designation", "Full name and current designation, such as CFO, Finance Director or Finance Head."],
  ["Company details", "Company name, industry, employee size and city."],
  ["LinkedIn profile", "Link to the decision-maker's LinkedIn profile."],
];

const prices = [
  ["1,000 contacts", "₹29 each", "₹36 each (about $0.40)"],
  ["5,000 contacts", "₹26 each", "₹34 each (about $0.38)"],
  ["10,000 contacts", "₹24 each", "₹32 each (about $0.36)"],
];

export default function CFODatabase() {
  useSeo({
    title: "CFO Database India: Direct Mobile Numbers | VitalHawks",
    description:
      "CFO contact list for India with direct mobile numbers, each verified by our team. US, UK and UAE too. Wrong numbers replaced free. From ₹24, 10 free to test.",
    path: "/cfo-database",
  });


  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          CFO mobile numbers
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          CFO database with direct mobile numbers in India, the US, UK and UAE
        </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
          Tell us which CFOs you want to reach. We find them and send you their direct mobile numbers and work emails, each verified by our team.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-base leading-relaxed">
            VitalHawks builds CFO contact lists with the direct mobile numbers of CFOs, finance directors and finance heads across India, the US, the UK and the UAE. Each number is verified by our team before delivery, and wrong numbers are replaced free within 48 hours on paid plans. It costs ₹29 per contact in India and ₹36 (about $0.40) elsewhere, and the first 10 are free.
          </p>
        </div>

        <div className="mt-10 flex items-center justify-center">
          <Link
            to="/SampleList"
            className="px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
          >
            Get 10 free CFO mobile numbers
          </Link>
        </div>
        <p className="mt-6 text-soft text-sm">
          <span className="font-semibold text-ink">82,000+</span> CFO and finance head contacts delivered in the last 12 months
        </p>
      </section>

      {/* Finance year */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-4 max-w-3xl">When is the best time to call a CFO in India?</h2>
          <p className="text-soft max-w-3xl mb-10 leading-relaxed">Most Indian companies run their books from April to March. The month you call decides what is on the CFO's desk, and what they want to talk about.</p>
          <div className="rounded-2xl border border-line overflow-hidden bg-surface">
            <table className="block sm:table w-full text-left">
              <thead className="hidden sm:table-header-group bg-tint"><tr><th scope="col" className="p-4 font-semibold">When you call</th><th scope="col" className="p-4 font-semibold">What is on the CFO's desk</th><th scope="col" className="p-4 font-semibold">What your team can ask</th></tr></thead>
              <tbody className="block sm:table-row-group">
                <tr className="block sm:table-row border-t border-line">
                  <th scope="row" className="block sm:table-cell p-4 font-semibold align-top sm:w-1/4">January to March</th><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">What is on the CFO's desk: </span>Closing the year and planning next year's budget.</td><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">What your team can ask: </span>“What has to go into next year's budget, and what can wait?”</td>
                </tr>
                <tr className="block sm:table-row border-t border-line">
                  <th scope="row" className="block sm:table-cell p-4 font-semibold align-top sm:w-1/4">April to June</th><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">What is on the CFO's desk: </span>A new budget, and the audit of last year's accounts.</td><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">What your team can ask: </span>“Which cost in this budget are you least comfortable with?”</td>
                </tr>
                <tr className="block sm:table-row border-t border-line">
                  <th scope="row" className="block sm:table-cell p-4 font-semibold align-top sm:w-1/4">July to September</th><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">What is on the CFO's desk: </span>Audit, board approval and the annual general meeting.</td><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">What your team can ask: </span>“What took your team the most time in this audit?”</td>
                </tr>
                <tr className="block sm:table-row border-t border-line">
                  <th scope="row" className="block sm:table-cell p-4 font-semibold align-top sm:w-1/4">October to December</th><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">What is on the CFO's desk: </span>Half the year is over. Actual spending is compared with the budget.</td><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">What your team can ask: </span>“Where are you spending more than you planned?”</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* First minute */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-4 max-w-3xl">What do you say in the first minute with a CFO?</h2>
          <p className="text-soft max-w-3xl mb-10 leading-relaxed">Leave the product out of it. Three questions are enough to find out if there is a reason to meet.</p>
          <ol className="divide-y divide-line border-y border-line">
            <li className="grid gap-3 md:grid-cols-[3rem_1fr_1fr] md:gap-8 py-6">
              <span className="text-3xl font-semibold text-accent">1</span>
              <p className="text-xl font-medium leading-snug">“How does your team handle this today?”</p>
              <p className="text-soft leading-relaxed">Start with how they work now. It is an easy question to answer.</p>
            </li>
            <li className="grid gap-3 md:grid-cols-[3rem_1fr_1fr] md:gap-8 py-6">
              <span className="text-3xl font-semibold text-accent">2</span>
              <p className="text-xl font-medium leading-snug">“What does that cost you every month, in time or in money?”</p>
              <p className="text-soft leading-relaxed">A CFO thinks in numbers. Let them say the number themselves.</p>
            </li>
            <li className="grid gap-3 md:grid-cols-[3rem_1fr_1fr] md:gap-8 py-6">
              <span className="text-3xl font-semibold text-accent">3</span>
              <p className="text-xl font-medium leading-snug">“What happens to that cost if nothing changes this year?”</p>
              <p className="text-soft leading-relaxed">Now stop talking. Their answer is the reason for the next meeting.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* Client result */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-10 md:grid-cols-[auto_1fr] md:gap-16 md:items-center">
          <p className="text-7xl sm:text-8xl font-semibold text-accent leading-none">8.4x</p>
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold mb-4">8.4 times revenue from one CFO list</h2>
            <p className="text-soft max-w-2xl leading-relaxed">The head of marketing at a financial services company needed CFOs and co-founders for one important campaign. We delivered the list within two days.</p>
          </div>
        </div>
      </section>

      {/* The gap */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Is your team depending on cold email alone?
          </h2>
          <p className="text-soft max-w-3xl mb-4 leading-relaxed">
            Sending emails feels productive, and it is easy to believe that CFOs will respond. But CFOs receive cold emails every day, and AI is increasing the number. Many sales teams get trapped in this passive approach: they send more emails and wait.
          </p>
          <p className="text-ink font-medium max-w-3xl mb-10 leading-relaxed">
            The best salespeople use all 3 channels: email, cold calls and LinkedIn.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Email
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Send a short introduction about your company. Then call one hour later.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Cold calls
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Call the CFO's mobile. Ask one good question, then let them talk.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                LinkedIn
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Connect before you call. Now you are a face, not an unknown number.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The cost of doing nothing */}
      <section className="on-plum bg-plum relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold text-ink mb-4 max-w-3xl">
            What happens if nothing changes for the next six months?
          </h2>
          <p className="text-soft max-w-3xl text-lg leading-relaxed">
            Your team keeps searching. Your competitor keeps calling. By then, how many of the CFOs you want will already be speaking to them? What would that mean for your sales target?
          </p>
        </div>
      </section>

      {/* What you get + price */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
              CFO contact list: what is included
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
              CFO contact pricing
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

      <SixLayers
        section="relative z-10 border-t border-line bg-surface"
        intro="Our team verifies every finance contact on six points before you receive the list."
        texts={[
          "A CFO, finance director or finance head, not an accounts executive.",
          "Only companies of the size you sell to, such as 200 to 500 employees.",
          "Finance heads based in the cities you choose, such as Mumbai or Pune.",
          "Product companies, service companies or both, whichever you need.",
          "Your existing customers are removed when you share the list with us.",
          "The mobile number and work email belong to that CFO.",
        ]}
      />

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
            The person who signs is where we go deepest
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Finance roles we cover
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">CFOs and Chief Financial Officers</li>
                <li className="tick">Finance directors and VPs of Finance</li>
                <li className="tick">Finance heads and controllers</li>
                <li className="tick">Treasury and FP&A heads</li>
                <li className="tick">Founders and MDs who own the finance call</li>
                <li className="tick">Company secretaries and compliance heads</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Where we find them
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Manufacturing and industrial companies</li>
                <li className="tick">IT services, SaaS and technology</li>
                <li className="tick">Lenders, fintechs and financial services</li>
                <li className="tick">Healthcare and pharma</li>
                <li className="tick">Real estate and infrastructure</li>
                <li className="tick">Mid-sized companies beyond the major cities</li>
              </ul>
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
          <p className="mt-6 text-soft text-sm">
            Delivery time, replacements and payment are on the{" "}
            <Link to="/Pricing" className="text-accent underline">Pricing page</Link>.
          </p>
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
              Who would you call first if you had their number?
            </h2>
            <p className="mt-2 text-soft text-base leading-relaxed">
              Ask for 10 free CFO mobile numbers built to your target, check them yourself, then decide.
            </p>
          </div>
          <div className="relative z-10 mt-2 md:mt-0 shrink-0">
            <Link
              to="/SampleList"
              className="inline-block px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
            >
              Get 10 free CFO mobile numbers
            </Link>
          </div>
        </div>
      </section>
      <RelatedGuides
        heading="Related lists"
        links={[
          { name: "CXO database India", path: "/cxo-database-india" },
          { name: "Financial services contacts", path: "/financial-services" },
          { name: "CEO database", path: "/ceo-database" },
          { name: "COO database", path: "/coo-database" },
          { name: "Insurance contact data", path: "/insurance-contact-data" },
          { name: "Business insurance leads", path: "/business-insurance-leads" },
          { name: "Business contact vs landline number", path: "/direct-dial-vs-mobile" },
          { name: "Pricing", path: "/Pricing" },
        ]}
      />
    </div>
  );
}
