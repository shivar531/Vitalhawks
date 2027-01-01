import React from "react";
import SixLayerTag from "./SixLayerTag";
import SixLayers from "./SixLayers";
import RegularDelivery from "./RegularDelivery";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

const faqs = [
  {
    q: "How do I get a CIO's direct mobile number?",
    a: "Tell us which companies you want to reach. VitalHawks finds the CIO, CTO or IT head at each one, and our team verifies their direct mobile number before delivery.",
  },
  {
    q: "Should I call the CIO, the CTO or the IT head?",
    a: "It depends on what you sell. For internal systems, infrastructure and enterprise software, start with the CIO. At a technology company, the CTO usually leads product and engineering decisions. For security, ask for the CISO. In smaller companies, the IT head or IT manager often decides with the founder.",
  },
  {
    q: "Can I get IT managers, IT directors and CISOs as well?",
    a: "Yes, you decide. We build the list with the job titles you choose: CIO, CTO, CISO, IT director, IT head or IT manager, and as many people per company as you want.",
  },
  {
    q: "How much does a CIO's mobile number cost?",
    a: "IT leaders cost the same as every other role: ₹29 each in India for 1,000 contacts, ₹26 for 5,000 and ₹24 for 10,000. For the US, UK and UAE it starts at ₹36 (about $0.40).",
  },
  {
    q: "Can I get a CIO list made for exactly what I need?",
    a: "Yes. Every list is built as per your requirements: location, job title, industry, company size and how many people you want per company. For example, CIOs of manufacturers with 500 or more employees in Pune, or IT heads at hospitals in Delhi NCR.",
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
  url: "https://www.vitalhawks.com/cio-database",
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "CIO direct mobile numbers",
  serviceType: "B2B contact data",
  description:
    "Direct mobile numbers of CIOs, CTOs and IT heads, built to the buyer's industry, company size and location, and verified by our team before delivery.",
  url: "https://www.vitalhawks.com/cio-database",
  provider: { "@type": "Organization", name: "VitalHawks", url: "https://www.vitalhawks.com/" },
  areaServed: ["India", "United States", "United Kingdom", "United Arab Emirates"],
  offers: [
    offer("India CIO contact, 1,000 pack, price per contact", "29"),
    offer("India CIO contact, 5,000 pack, price per contact", "26"),
    offer("India CIO contact, 10,000 pack, price per contact", "24"),
    offer("International CIO contact, 1,000 pack, price per contact", "36"),
    offer("International CIO contact, 5,000 pack, price per contact", "34"),
    offer("International CIO contact, 10,000 pack, price per contact", "32"),
  ],
};

const included = [
  ["Contact details", "CIO direct business contact: mobile number and work email address."],
  ["Name and designation", "Full name and current designation, such as CIO, CTO, CISO or IT Head."],
  ["Company details", "Company name, industry, employee size and city."],
  ["LinkedIn profile", "Link to the decision-maker's LinkedIn profile."],
];

const prices = [
  ["1,000 contacts", "₹29 each", "₹36 each (about $0.40)"],
  ["5,000 contacts", "₹26 each", "₹34 each (about $0.38)"],
  ["10,000 contacts", "₹24 each", "₹32 each (about $0.36)"],
];

export default function CIODatabase() {
  useSeo({
    title: "CIO Database India: IT Head Mobile Numbers | VitalHawks",
    description:
      "CIO contact list for India: direct mobile numbers of CIOs, CTOs, CISOs and IT heads, verified by our team. US, UK and UAE too. From ₹24, 10 free to test.",
    path: "/cio-database",
  });


  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          CIO mobile numbers
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          CIO and IT head database with mobile numbers in India, the US, UK and UAE
        </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
          Tell us which CIOs and IT heads you want to reach. We find them and send you their direct mobile numbers and work emails, each verified by our team.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-base leading-relaxed">
            VitalHawks builds CIO contact lists with the direct mobile numbers of CIOs, CTOs, CISOs and IT heads across India, the US, the UK and the UAE. Each number is verified by our team before delivery, and wrong numbers are replaced free within 48 hours on paid plans. It costs ₹29 per contact in India and ₹36 (about $0.40) elsewhere, and the first 10 are free.
          </p>
        </div>

        <div className="mt-10 flex items-center justify-center">
          <Link
            to="/SampleList"
            className="px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
          >
            Get 10 free CIO mobile numbers
          </Link>
        </div>
        <p className="mt-6 text-soft text-sm">
          <span className="font-semibold text-ink">80,000+</span> CTOs, CIOs and tech leaders delivered in the last 12 months
        </p>
      </section>

      {/* Buying signals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-4 max-w-3xl">Which companies should your team call first?</h2>
          <p className="text-soft max-w-3xl mb-10 leading-relaxed">A company rarely buys technology without a reason. These events tell you a new IT decision may be close.</p>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl bg-tint p-6">
              <h3 className="text-lg font-semibold">A new CIO or CTO joins</h3>
              <p className="mt-2 text-soft leading-relaxed">New leaders often review the vendors they inherit.</p>
            </div>
            <div className="rounded-2xl bg-tint p-6">
              <h3 className="text-lg font-semibold">Cloud or security hiring</h3>
              <p className="mt-2 text-soft leading-relaxed">A company hires for work it has already decided to do.</p>
            </div>
            <div className="rounded-2xl bg-tint p-6">
              <h3 className="text-lg font-semibold">A new office or plant</h3>
              <p className="mt-2 text-soft leading-relaxed">Every new site needs a network, devices and licences.</p>
            </div>
            <div className="rounded-2xl bg-tint p-6">
              <h3 className="text-lg font-semibold">A merger or acquisition</h3>
              <p className="mt-2 text-soft leading-relaxed">Two sets of systems have to work as one.</p>
            </div>
            <div className="rounded-2xl bg-tint p-6">
              <h3 className="text-lg font-semibold">A contract near renewal</h3>
              <p className="mt-2 text-soft leading-relaxed">This is when the IT team compares other options.</p>
            </div>
            <div className="rounded-2xl bg-tint p-6">
              <h3 className="text-lg font-semibold">New funding</h3>
              <p className="mt-2 text-soft leading-relaxed">Bigger teams need more software, security and support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* The cost of doing nothing */}
      <section className="on-plum bg-plum relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold text-ink mb-4 max-w-3xl">
            What happens if your competitor calls the CIO first?
          </h2>
          <p className="text-soft max-w-3xl text-lg leading-relaxed">
            They sign the contract, and your team waits for the next renewal. How many deals like that can your sales target take this year?
          </p>
          <p className="mt-5 text-ink font-medium max-w-3xl text-lg leading-relaxed">
            We help you reach the CIO before your competitor does. Our team provides buying-intent leads, so you know which companies to call first.
          </p>
        </div>
      </section>

      {/* The solution, wording from the homepage */}
      <section className="relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
            What if your team only had to make the call?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border-t-2 border-ink pt-5">
              <p className="text-sm text-soft mb-2">Step 1</p>
              <h3 className="text-xl font-semibold mb-2">You tell us who you sell to</h3>
              <p className="text-soft text-sm leading-relaxed">You name the industries, cities and company sizes, and whether you need the CIO, CTO, CISO or IT head.</p>
            </div>
            <div className="border-t-2 border-ink pt-5">
              <p className="text-sm text-soft mb-2">Step 2</p>
              <h3 className="text-xl font-semibold mb-2">We find them and check them</h3>
              <p className="text-soft text-sm leading-relaxed">We research each technology leader fresh for your order and verify the mobile number and email.</p>
            </div>
            <div className="border-t-2 border-ink pt-5">
              <p className="text-sm text-soft mb-2">Step 3</p>
              <h3 className="text-xl font-semibold mb-2">Your team starts calling</h3>
              <p className="text-soft text-sm leading-relaxed">We usually deliver 2,000 contacts in 24 hours. Load the file in your CRM and start.</p>
            </div>
          </div>
        </div>
      </section>

      {/* One CIO, three channels */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-4 max-w-3xl">How many vendors emailed your CIO this morning?</h2>
          <p className="text-soft max-w-3xl mb-10 leading-relaxed">Software, cloud and security companies all write to the same person, and AI has made it easy to send thousands more. The best salespeople use email, cold calls and LinkedIn together. Here is how that looks with one CIO.</p>
          <ol className="grid gap-8 md:grid-cols-3 md:gap-0">
            <li className="border-l-2 md:border-l-0 md:border-t-2 border-accent pl-6 md:pl-0 md:pt-6 md:pr-8">
              <p className="text-2xl font-semibold text-accent">The day before</p>
              <h3 className="mt-2 text-lg font-semibold">Connect on LinkedIn</h3>
              <p className="mt-2 text-soft leading-relaxed">Your name is familiar before you say a word.</p>
            </li>
            <li className="border-l-2 md:border-l-0 md:border-t-2 border-accent pl-6 md:pl-0 md:pt-6 md:pr-8">
              <p className="text-2xl font-semibold text-accent">10:00 am</p>
              <h3 className="mt-2 text-lg font-semibold">Send a short email</h3>
              <p className="mt-2 text-soft leading-relaxed">Name the one system you want to replace or improve.</p>
            </li>
            <li className="border-l-2 md:border-l-0 md:border-t-2 border-accent pl-6 md:pl-0 md:pt-6 md:pr-8">
              <p className="text-2xl font-semibold text-accent">11:00 am</p>
              <h3 className="mt-2 text-lg font-semibold">Call the CIO's mobile</h3>
              <p className="mt-2 text-soft leading-relaxed">Mention the email, then ask what is on the IT plan this year.</p>
            </li>
          </ol>
        </div>
      </section>

      <RegularDelivery text="New IT projects start all year. Our team can deliver new CIOs and IT heads every week, every 2 weeks or every month, as per your requirements." />

      {/* What you get + price */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
              CIO contact list: what is included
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
              CIO contact pricing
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

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
            IT leaders and industries we cover
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Technology roles we cover
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">CIOs and Chief Information Officers</li>
                <li className="tick">IT heads and IT directors</li>
                <li className="tick">Heads of Digital and Digital Transformation</li>
                <li className="tick">CTOs and VPs of Technology</li>
                <li className="tick">Infrastructure and cloud heads</li>
                <li className="tick">Information security leaders (for CISO-only lists, see the <Link to="/ciso-database" className="text-accent underline">CISO contact list</Link>)</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Where we find them
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Manufacturing and industrial enterprises</li>
                <li className="tick">Hospitals and diagnostics chains</li>
                <li className="tick">Banking, lending and insurance</li>
                <li className="tick">IT services and SaaS companies</li>
                <li className="tick">Retail and logistics</li>
                <li className="tick">Mid-market companies beyond the major cities</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <SixLayers
        section="relative z-10 border-t border-line bg-surface"
        intro="Before a technology contact reaches your team, ours has verified six things."
        texts={[
          "A CIO, CTO, CISO or IT head, not a support engineer.",
          "Enterprises, mid-size companies or both, by exact employee count.",
          "IT leaders in the cities you want to cover.",
          "Companies that buy technology or companies that sell it, as you ask.",
          "Current clients and partners stay off the list when you share their names.",
          "Both the mobile and the work email belong to that IT leader.",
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
              Which IT head should hear from you this week?
            </h2>
            <p className="mt-2 text-soft text-base leading-relaxed">
              Ask for 10 free CIO mobile numbers built to your target, check them yourself, then decide.
            </p>
          </div>
          <div className="relative z-10 mt-2 md:mt-0 shrink-0">
            <Link
              to="/SampleList"
              className="inline-block px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
            >
              Get 10 free CIO mobile numbers
            </Link>
          </div>
        </div>
      </section>
      <RelatedGuides
        heading="Related lists"
        links={[
          { name: "CXO database India", path: "/cxo-database-india" },
          { name: "IT services company database", path: "/it-company-database" },
          { name: "SaaS company database", path: "/saas-companies-database" },
          { name: "Cybersecurity company database", path: "/cybersecurity-companies-database" },
          { name: "CISO contact list", path: "/ciso-database" },
          { name: "CEO database", path: "/ceo-database" },
          { name: "Pricing", path: "/Pricing" },
        ]}
      />
    </div>
  );
}
