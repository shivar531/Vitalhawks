import RelatedGuides from "./RelatedGuides";
import React from "react";
import SixLayerTag from "./SixLayerTag";
import SixLayers from "./SixLayers";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "How can I find the contact number of a company owner, founder or director?",
    a: "Send us the companies you want. We find the founder, co-founder or director at each one, along with their direct mobile number.",
  },
  {
    q: "Should I call the CEO or the founder?",
    a: "In a company run by its owner, the founder or managing director usually decides, whatever the title says. In a larger company with a hired CEO, the CEO sets direction and a department head often runs the purchase. Tell us the company size you sell to and we match the title to it.",
  },
  {
    q: "Can I get co-founders, directors and department heads at the same company?",
    a: "Yes, you decide. If you want one person per company, we build the list that way. If you want two, such as the founder and the co-founder, we do it that way.",
  },
  {
    q: "How much does a CEO or founder's mobile number cost?",
    a: "A founder or CEO contact in India is ₹29. The price drops to ₹26 at 5,000 contacts and ₹24 at 10,000. You buy the file once and keep it, with no subscription.",
  },
  {
    q: "Can I get a founder list made for exactly what I need?",
    a: "Yes. Every list is built as per your requirements: location, job title, industry, company size and how many people you want per company. For example, founders of 50 to 200 employee manufacturers in Ahmedabad, or SaaS CEOs in Bengaluru.",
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
    "Direct mobile numbers of CEOs, founders and managing directors, built to the buyer's industry, company size and location, and verified by our team before delivery.",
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
  ["Contact details", "CEO and founder direct business contact: mobile number and work email address."],
  ["Name and designation", "Full name and current designation, such as CEO, Founder or Managing Director."],
  ["Company details", "Company name, industry, employee size and city."],
  ["LinkedIn profile", "Link to the decision-maker's LinkedIn profile."],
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
      "Direct contact numbers of CEOs, founders and directors in India, verified by our team. US, UK and UAE too. Wrong numbers replaced free. From ₹24, 10 free.",
    path: "/ceo-database",
  });


  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          CEO and founder mobile numbers
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          CEO and founder database with mobile numbers in India, the US, UK and UAE
        </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
          Tell us which CEOs and founders you want to reach. We find them and send you their direct mobile numbers and work emails, each verified by our team.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-base leading-relaxed">
            VitalHawks provides the direct contact numbers of CEOs, founders, co-founders and company directors across India, the US, the UK and the UAE. Each number is verified by our team before delivery, and wrong numbers are replaced free within 48 hours on paid plans. It costs ₹29 per contact in India and ₹36 (about $0.40) elsewhere, and the first 10 are free.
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

      {/* Who decides */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-4 max-w-3xl">Who really decides in the company you are calling?</h2>
          <p className="text-soft max-w-3xl mb-10 leading-relaxed">A title does not tell you who decides. The type of company usually does.</p>
          <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            <div className="border-l-4 border-accent pl-6">
              <h3 className="text-xl font-semibold">Founder-led company</h3>
              <p className="mt-2 font-medium text-accent">Call the founder</p>
              <p className="mt-2 text-soft leading-relaxed">One person often sees the problem, owns the money and makes the decision.</p>
            </div>
            <div className="border-l-4 border-accent pl-6">
              <h3 className="text-xl font-semibold">Family business</h3>
              <p className="mt-2 font-medium text-accent">Call the managing director</p>
              <p className="mt-2 text-soft leading-relaxed">Another director in the family may share the decision. Ask who else should hear this.</p>
            </div>
            <div className="border-l-4 border-accent pl-6">
              <h3 className="text-xl font-semibold">Funded startup</h3>
              <p className="mt-2 font-medium text-accent">Call the co-founder who owns the problem</p>
              <p className="mt-2 text-soft leading-relaxed">Co-founders usually divide the work: one runs product, another runs sales or operations.</p>
            </div>
            <div className="border-l-4 border-accent pl-6">
              <h3 className="text-xl font-semibold">Large company with an appointed CEO</h3>
              <p className="mt-2 font-medium text-accent">Call the CEO and the department head</p>
              <p className="mt-2 text-soft leading-relaxed">The CEO sets the priority. The department head usually chooses the supplier.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What you get + price */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
              CEO contact list: what is included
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
              CEO contact pricing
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

      {/* Objections */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-4 max-w-3xl">What do you say when a founder wants to end the call?</h2>
          <p className="text-soft max-w-3xl mb-10 leading-relaxed">Most calls end at the first objection. One calm question can keep the conversation going.</p>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-sm text-soft">The founder says</p>
              <p className="mt-1 text-lg font-semibold">“Send me an email.”</p>
              <p className="mt-5 text-sm text-soft">Your team asks</p>
              <p className="mt-1 text-lg text-accent">“I will. What should it cover to be worth your time?”</p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-sm text-soft">The founder says</p>
              <p className="mt-1 text-lg font-semibold">“We already have a vendor.”</p>
              <p className="mt-5 text-sm text-soft">Your team asks</p>
              <p className="mt-1 text-lg text-accent">“That makes sense. If you could change one thing about it, what would it be?”</p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-sm text-soft">The founder says</p>
              <p className="mt-1 text-lg font-semibold">“Call me next month.”</p>
              <p className="mt-5 text-sm text-soft">Your team asks</p>
              <p className="mt-1 text-lg text-accent">“Of course. What will be different next month?”</p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-sm text-soft">The founder says</p>
              <p className="mt-1 text-lg font-semibold">“How much does it cost?”</p>
              <p className="mt-5 text-sm text-soft">Your team asks</p>
              <p className="mt-1 text-lg text-accent">“I will tell you. First, what would it need to do for you to be worth paying for?”</p>
            </div>
          </div>
        </div>
      </section>

      {/* Client result */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-10 md:grid-cols-2 md:items-center">
          <blockquote>
            <p className="text-2xl font-medium leading-snug">“Moving prospect research off our SDR team is one of the best things we've done. Our team of 6 to 7 SDRs used to book 60 demos. Now they book 104.”</p>
            <footer className="mt-4 text-soft text-sm">Sales head, IT company</footer>
          </blockquote>
          <div className="flex gap-12">
            <div><p className="text-5xl font-semibold text-mute">60</p><p className="text-sm text-soft mt-2">demos before</p></div>
            <div><p className="text-5xl font-semibold text-accent">104</p><p className="text-sm text-soft mt-2">demos after</p></div>
          </div>
        </div>
      </section>

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
            Founders, CEOs and directors we cover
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
          <h2 className="text-3xl sm:text-4xl font-semibold max-w-3xl">
            We usually deliver 2,000 contacts in 24 hours
          </h2>
        </div>
      </section>

      <SixLayers
        section="relative z-10 border-t border-line bg-surface"
        intro="Six points are verified by our team for every founder and CEO on your list."
        texts={[
          "A founder, CEO or managing director, not a department head.",
          "Founder-led companies of the size you want, such as 50 to 200 employees.",
          "Founders in the city, state or country you sell to.",
          "Manufacturers, service firms or software companies, whichever you ask for.",
          "Companies you already work with are left out when you tell us their names.",
          "The direct mobile number and email reach the founder, not a general company line.",
        ]}
      />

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
              Which founder has your team been trying to reach?
            </h2>
            <p className="mt-2 text-soft text-base leading-relaxed">
              Ask for 10 free CEO or founder mobile numbers built to your target, check them yourself, then decide.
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
          { name: "Business contact vs landline number", path: "/direct-dial-vs-mobile" },
          { name: "How to find executive phone numbers", path: "/executive-mobile-numbers" },
          { name: "Pricing", path: "/Pricing" },
        ]}
      />
    </div>
  );
}
