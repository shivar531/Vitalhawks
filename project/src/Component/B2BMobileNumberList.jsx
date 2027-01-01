import React from "react";
import { Link } from "react-router-dom";
import SixLayerTag from "./SixLayerTag";
import WrongNumberCost from "./WrongNumberCost";
import useSeo from "../utils/useSeo";

// Page for "business contact number list" and "how much does one B2B mobile
// number cost". Every price and count here also appears on Pricing or Home.

const faqs = [
  {
    q: "How much does one B2B mobile number cost?",
    a: "At VitalHawks, one business contact in India costs ₹29, and one outside India costs ₹36 (about $0.40). Each contact includes the person's direct mobile number and work email. The price comes down to ₹24 in India and ₹32 abroad when you order 10,000.",
  },
  {
    q: "Can I get a business contact number list for one industry or city?",
    a: "Yes. Every list is built as per your requirements: industry, city, company size, job title and the number of people you want in each company. Manufacturing companies in Punjab or finance companies in Mumbai, for example.",
  },
  {
    q: "Is this the company's number or the person's number?",
    a: "The person's. You receive the direct business contact of the decision-maker you asked for: their own mobile number, with their work email next to it.",
  },
  {
    q: "Do you sell a ready-made PDF or Excel file of business numbers?",
    a: "No. A file that is already made was made for someone else, and it gets older every month. Our team researches your list after you order and delivers it in a sheet that your team or CRM can use.",
  },
  {
    q: "Can I get new business contacts every month?",
    a: "Yes. Our team can deliver every week, every two weeks or every month. Each delivery is checked against the earlier ones, so you do not pay for the same person twice.",
  },
  {
    q: "What happens if a business contact number is wrong?",
    a: "On paid plans, tell us which number is wrong and our team replaces it free within 48 hours.",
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

const prices = [
  ["1,000 contacts", "₹29", "₹36"],
  ["5,000 contacts", "₹26", "₹34"],
  ["10,000 contacts", "₹24", "₹32"],
];

const delivered = [
  ["CEOs and managing directors", "100,000+", "/ceo-database"],
  ["Founders and co-founders", "85,000+", "/ceo-database"],
  ["CFOs and finance heads", "82,000+", "/cfo-database"],
  ["CTOs, CIOs and IT heads", "80,000+", "/cio-database"],
  ["Marketing heads", "80,000+", "/cmo-database"],
  ["HR heads", "50,000+", "/hr-director-database"],
  ["Sales heads", "45,000+", "/sales-head-database"],
  ["COOs and operations heads", "30,000+", "/coo-database"],
];

const reasons = [
  ["The person has changed jobs", "The list still shows the old company and the old title.", "Our team checks the current job title and company before delivery."],
  ["It belongs to someone with the same name", "There can be many people called Amit Sharma in one city.", "We match the person with the company, the location and the role."],
  ["It is the company's number", "It looks like a personal contact on the sheet. It is the same number on ten rows.", "We deliver the direct business contact of the person, not one number for the whole company."],
  ["Nobody checked it", "The seller bought the file and sold it again.", "Every contact goes through 6 layers of verification. If one is still wrong on a paid plan, we replace it free within 48 hours."],
];

const example = [
  ["Name", "Full name of the person"],
  ["Job title", "Chief Financial Officer"],
  ["Company", "Auto parts manufacturer, 450 employees"],
  ["Location", "Pune, Maharashtra"],
  ["Direct mobile number", "+91 98••• •••10"],
  ["Work email", "name@company.com"],
];

const wrap = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14";
const h2 = "text-3xl sm:text-4xl font-semibold mb-4 max-w-3xl";
const a = "text-accent underline underline-offset-4";

export default function B2BMobileNumberList() {
  useSeo({
    title: "Business Contact Number List: B2B Mobiles | VitalHawks",
    description:
      "Direct business contact numbers of decision-makers in India, the US, UK and UAE. ₹29 per contact with work email, verified by our team. Test 10 free.",
    path: "/b2b-mobile-number-list",
  });

  return (
    <div className="relative bg-page text-ink overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="on-plum bg-plum relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-16 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <SixLayerTag />
            <h1 className="text-4xl sm:text-5xl font-semibold leading-tight text-ink">
              B2B mobile number list: direct business contacts of the people who decide
            </h1>
            <p className="mt-6 text-soft text-lg leading-relaxed max-w-2xl">
              Your team does not need more numbers. It needs the right person to say hello. Our team finds and verifies direct business contacts in India, the US, UK and UAE, as per your requirements.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/SampleList" className="inline-block text-center px-6 py-3 rounded-lg bg-call hover:bg-call-deep font-medium">
                Get 10 business contacts free
              </Link>
              <Link to="/Pricing" className="inline-block text-center px-6 py-3 rounded-lg border border-line text-ink">
                See pricing
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-line p-6">
            <p className="text-sm text-soft">One business contact</p>
            <dl className="mt-4 divide-y divide-line">
              {example.map(([k, val]) => (
                <div key={k} className="py-3">
                  <dt className="text-sm text-soft">{k}</dt>
                  <dd className="text-ink font-medium">{val}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-soft">An example, not a real person.</p>
          </div>
        </div>
      </section>

      {/* Cost */}
      <section className="relative z-10">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16`}>
          <div>
            <h2 className={h2}>How much does one B2B mobile number cost?</h2>
            <p className="text-lg leading-relaxed">
              One direct business contact costs <strong>₹29 in India</strong> and <strong>₹36 (about $0.40) abroad</strong>. That includes the mobile number and the work email. You pay per contact, with no software to buy.
            </p>
            <p className="mt-4 text-soft leading-relaxed">
              Comparing other companies? See{" "}
              <Link to="/mobile-number-providers-compared" className={a}>mobile number providers compared</Link>.
            </p>
          </div>
          <table className="w-full text-left self-start">
            <thead>
              <tr className="border-b border-line text-soft">
                <th scope="col" className="py-4 pr-4 font-medium">Order size</th>
                <th scope="col" className="py-4 pr-4 font-medium">India, per contact</th>
                <th scope="col" className="py-4 font-medium">US, UK, UAE, per contact</th>
              </tr>
            </thead>
            <tbody>
              {prices.map(([size, india, abroad]) => (
                <tr key={size} className="border-b border-line">
                  <th scope="row" className="py-5 pr-4 font-semibold">{size}</th>
                  <td className="py-5 pr-4 text-2xl font-semibold text-accent">{india}</td>
                  <td className="py-5 text-2xl font-semibold text-accent">{abroad}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Calculator */}
      <section className="relative z-10 border-t border-line bg-tint">
        <div className={wrap}>
          <h2 className={h2}>What are wrong numbers costing your business?</h2>
          <p className="text-soft max-w-3xl mb-10 leading-relaxed">
            A cheap list has a second price: your team's time. These figures are only a starting example. Change them to match your team.
          </p>
          <WrongNumberCost />
        </div>
      </section>

      {/* Why numbers go wrong */}
      <section className="relative z-10 border-t border-line">
        <div className={wrap}>
          <h2 className={h2}>Why do business contact numbers go wrong?</h2>
          <p className="text-soft max-w-3xl mb-10 leading-relaxed">
            A wrong number looks exactly like a right one until somebody calls it. These are the four usual reasons.
          </p>
          <div className="divide-y divide-line border-y border-line">
            {reasons.map(([why, what, fix]) => (
              <div key={why} className="grid gap-3 md:grid-cols-[1fr_1.2fr_1.4fr] md:gap-10 py-7">
                <h3 className="text-xl font-semibold">{why}</h3>
                <p className="text-soft leading-relaxed">{what}</p>
                <p className="leading-relaxed"><span className="text-accent font-medium">What we do: </span>{fix}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivered */}
      <section className="relative z-10 border-t border-line">
        <div className={wrap}>
          <h2 className={h2}>Whose business contacts do companies ask us for?</h2>
          <p className="text-soft max-w-3xl mb-10 leading-relaxed">
            Our team has delivered more than 550,000 verified contacts in the last 12 months. These are the roles companies order most.
          </p>
          <ul className="grid gap-x-12 sm:grid-cols-2">
            {delivered.map(([role, count, to]) => (
              <li key={role} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                <Link to={to} className="text-lg underline decoration-line underline-offset-4 hover:text-accent">{role}</Link>
                <span className="text-2xl font-semibold text-accent">{count}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Calling rules */}
      <section className="relative z-10 border-t border-line bg-surface">
        <div className={wrap}>
          <h2 className={h2}>What should your team know before calling business contacts?</h2>
          <p className="text-soft max-w-3xl mb-10 leading-relaxed">
            The rules are different in each country. This is general information, not legal advice.
          </p>
          <dl className="grid gap-x-12 gap-y-8 md:grid-cols-2">
            <div>
              <dt className="text-xl font-semibold">India</dt>
              <dd className="mt-2 text-soft leading-relaxed">Promotional calls go out from 140-series numbers through a registered sender, and Do Not Disturb choices apply to business calls too. Ask your telecom operator what your calls need. Our team checks Indian numbers against the DND list. See our <Link to="/b2b-calling-data" className={a}>B2B calling data</Link>.</dd>
            </div>
            <div>
              <dt className="text-xl font-semibold">United States</dt>
              <dd className="mt-2 text-soft leading-relaxed">Numbers should be checked against the National Do Not Call Registry. Our team does this for US mobile numbers before delivery. Read the <Link to="/b2b-cold-calling-mobile-rules" className={a}>US cold calling rules</Link>.</dd>
            </div>
            <div>
              <dt className="text-xl font-semibold">United Kingdom</dt>
              <dd className="mt-2 text-soft leading-relaxed">Check your list against TPS and CTPS before calling. See <Link to="/b2b-data-uk" className={a}>UK business contacts</Link>.</dd>
            </div>
            <div>
              <dt className="text-xl font-semibold">United Arab Emirates</dt>
              <dd className="mt-2 text-soft leading-relaxed">Telemarketing has its own rules, so check what applies to your company first. See <Link to="/b2b-data-uae" className={a}>UAE business contacts</Link>.</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-8">Questions about business contact number lists</h2>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="cursor-pointer list-none flex justify-between gap-6 text-lg font-medium">
                  {f.q}
                  <span aria-hidden="true" className="text-accent group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-soft leading-relaxed max-w-3xl">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="on-plum bg-plum relative z-10">
        <div className={`${wrap} text-center`}>
          <h2 className="text-3xl sm:text-4xl font-semibold text-ink">Call 10 of our business contacts before you decide</h2>
          <p className="mt-4 mb-8 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
            Tell us the industry, city and job title. Our team sends 10 direct business contacts free, and your own calls will tell you the rest.
          </p>
          <Link to="/SampleList" className="inline-block px-8 py-4 rounded-lg bg-call hover:bg-call-deep font-medium">
            Get 10 business contacts free
          </Link>
        </div>
      </section>
    </div>
  );
}
