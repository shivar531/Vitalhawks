import React from "react";
import SixLayerTag from "./SixLayerTag";
import SixLayers from "./SixLayers";
import RegularDelivery from "./RegularDelivery";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

const faqs = [
  {
    q: "How do I get the HR contact details of a company?",
    a: "Tell us which companies you want to reach. VitalHawks finds the right HR contact at each one and sends you their name, designation, direct mobile number and work email. Our team verifies every contact before delivery.",
  },
  {
    q: "Which HR person should I call?",
    a: "It depends on what you sell. For recruitment or staffing, start with the talent acquisition head. For training, ask for the learning and development head. For HR software, insurance or payroll, the HR head or CHRO usually leads the decision. In smaller companies, the HR manager often decides with the founder.",
  },
  {
    q: "Can I get HR managers as well as HR heads and CHROs?",
    a: "Yes, you decide. We build the list with the job titles you choose: CHRO, HR director, HR head, HR manager, talent acquisition head or L&D head, and as many people per company as you want.",
  },
  {
    q: "How much does an HR contact cost?",
    a: "1,000 HR contacts in India cost ₹29,000, which is ₹29 each. Larger orders go down to ₹24 each. The mobile number, email, designation and LinkedIn profile are all included.",
  },
  {
    q: "Can I get an HR list by city or industry?",
    a: "Yes. Every list is built as per your requirements: location, job title, industry, company size and how many people you want per company. For example, HR heads of IT companies in Bengaluru, or HR managers at manufacturers in Pune.",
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
  url: "https://www.vitalhawks.com/hr-director-database",
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "HR direct mobile numbers",
  serviceType: "B2B contact data",
  description:
    "Direct mobile numbers of HR heads, HR directors and CHROs, built to the buyer's industry, company size and location, and verified by our team before delivery.",
  url: "https://www.vitalhawks.com/hr-director-database",
  provider: { "@type": "Organization", name: "VitalHawks", url: "https://www.vitalhawks.com/" },
  areaServed: ["India", "United States", "United Kingdom", "United Arab Emirates"],
  offers: [
    offer("India HR contact, 1,000 pack, price per contact", "29"),
    offer("India HR contact, 5,000 pack, price per contact", "26"),
    offer("India HR contact, 10,000 pack, price per contact", "24"),
    offer("International HR contact, 1,000 pack, price per contact", "36"),
    offer("International HR contact, 5,000 pack, price per contact", "34"),
    offer("International HR contact, 10,000 pack, price per contact", "32"),
  ],
};

const included = [
  ["Contact details", "HR direct business contact: mobile number and work email address."],
  ["Name and designation", "Full name and current designation, such as CHRO, HR Director or HR Head."],
  ["Company details", "Company name, industry, employee size and city."],
  ["LinkedIn profile", "Link to the decision-maker's LinkedIn profile."],
];

const prices = [
  ["1,000 contacts", "₹29 each", "₹36 each (about $0.40)"],
  ["5,000 contacts", "₹26 each", "₹34 each (about $0.38)"],
  ["10,000 contacts", "₹24 each", "₹32 each (about $0.36)"],
];

export default function HRDatabase() {
  useSeo({
    title: "HR Database India: HR Head Mobile Numbers | VitalHawks",
    description:
      "HR contact list for India: direct mobile numbers of HR heads, HR directors, CHROs and HR managers, verified by our team. US, UK and UAE too. From ₹24, 10 free.",
    path: "/hr-director-database",
  });


  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          HR mobile numbers
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          HR contact database with mobile numbers in India, the US, UK and UAE
        </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
          Tell us which HR heads you want to reach. We find them and send you their direct mobile numbers and work emails, each verified by our team.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-base leading-relaxed">
            VitalHawks builds HR contact lists with the direct mobile numbers of HR heads, HR directors, CHROs and HR managers across India, the US, the UK and the UAE, for companies that sell to HR teams. Each number is verified by our team before delivery, and wrong numbers are replaced free within 48 hours on paid plans. It costs ₹29 per contact in India and ₹36 (about $0.40) elsewhere, and the first 10 are free.
          </p>
        </div>

        <div className="mt-10 flex items-center justify-center">
          <Link
            to="/SampleList"
            className="px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
          >
            Get 10 free HR mobile numbers
          </Link>
        </div>
        <p className="mt-6 text-soft text-sm">
          <span className="font-semibold text-ink">50,000+</span> HR heads and CHROs delivered in the last 12 months
        </p>
      </section>

      {/* Who to call */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-4 max-w-3xl">Which HR person should your team call?</h2>
          <p className="text-soft max-w-3xl mb-10 leading-relaxed">HR is not one buyer. The wrong person can only pass you on. The right person can say yes. Find what you sell below.</p>
          <div className="rounded-2xl border border-line overflow-hidden bg-surface">
            <table className="block sm:table w-full text-left">
              <thead className="hidden sm:table-header-group bg-tint"><tr><th scope="col" className="p-4 font-semibold">What you sell</th><th scope="col" className="p-4 font-semibold">Call first</th><th scope="col" className="p-4 font-semibold">Bring in next</th></tr></thead>
              <tbody className="block sm:table-row-group">
                <tr className="block sm:table-row border-t border-line">
                  <th scope="row" className="block sm:table-cell p-4 font-semibold align-top sm:w-1/4">Recruitment or staffing</th><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">Call first: </span>Talent acquisition head</td><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">Bring in next: </span>HR head</td>
                </tr>
                <tr className="block sm:table-row border-t border-line">
                  <th scope="row" className="block sm:table-cell p-4 font-semibold align-top sm:w-1/4">Corporate training</th><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">Call first: </span>Learning and development head</td><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">Bring in next: </span>CHRO or HR head</td>
                </tr>
                <tr className="block sm:table-row border-t border-line">
                  <th scope="row" className="block sm:table-cell p-4 font-semibold align-top sm:w-1/4">HR software or payroll</th><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">Call first: </span>HR head or CHRO</td><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">Bring in next: </span>IT head and finance head</td>
                </tr>
                <tr className="block sm:table-row border-t border-line">
                  <th scope="row" className="block sm:table-cell p-4 font-semibold align-top sm:w-1/4">Group health insurance</th><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">Call first: </span>Compensation and benefits head</td><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">Bring in next: </span>CFO or finance head</td>
                </tr>
                <tr className="block sm:table-row border-t border-line">
                  <th scope="row" className="block sm:table-cell p-4 font-semibold align-top sm:w-1/4">Background verification</th><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">Call first: </span>Talent acquisition head</td><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">Bring in next: </span>HR operations head</td>
                </tr>
                <tr className="block sm:table-row border-t border-line">
                  <th scope="row" className="block sm:table-cell p-4 font-semibold align-top sm:w-1/4">Employee engagement or gifting</th><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">Call first: </span>HR manager</td><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">Bring in next: </span>HR head</td>
                </tr>
                <tr className="block sm:table-row border-t border-line">
                  <th scope="row" className="block sm:table-cell p-4 font-semibold align-top sm:w-1/4">Anything, to a small company</th><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">Call first: </span>HR manager</td><td className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top"><span className="sm:hidden font-medium text-ink">Bring in next: </span>Founder</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* What you get + price */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold mb-6">
              HR contact list: what is included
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
              HR contact pricing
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

      {/* Email alone */}
      <section className="on-plum bg-plum relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-6 md:grid-cols-2 md:gap-16">
          <h2 className="text-3xl sm:text-4xl font-semibold text-ink">Why do HR heads stop replying to emails?</h2>
          <div className="text-soft text-lg leading-relaxed space-y-4">
            <p>Job applicants, recruiters, trainers and software companies all write to HR. Now AI helps every one of them write more.</p>
            <p className="text-ink font-medium">Your competitor is in the same inbox. What if your team called instead?</p>
          </div>
        </div>
      </section>

      {/* Before you buy */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-4 max-w-3xl">What should you check before you buy an HR list?</h2>
          <p className="text-soft max-w-3xl mb-10 leading-relaxed">Ask these four questions about any HR database, including ours.</p>
          <dl className="grid gap-x-12 gap-y-8 md:grid-cols-2">
            <div className="border-b border-line pb-6">
              <dt className="text-xl font-semibold">Is it their own mobile number?</dt>
              <dd className="mt-2 text-soft leading-relaxed">A company line is shared by many people. A direct mobile reaches one.</dd>
            </div>
            <div className="border-b border-line pb-6">
              <dt className="text-xl font-semibold">Do they work in HR at that company?</dt>
              <dd className="mt-2 text-soft leading-relaxed">A recruiter at a staffing agency also has “HR” in the title, but does not buy for the company.</dd>
            </div>
            <div className="border-b border-line pb-6">
              <dt className="text-xl font-semibold">Are they still in that job?</dt>
              <dd className="mt-2 text-soft leading-relaxed">An old list keeps the people who have already left.</dd>
            </div>
            <div className="border-b border-line pb-6">
              <dt className="text-xl font-semibold">What happens if a number is wrong?</dt>
              <dd className="mt-2 text-soft leading-relaxed">With us, a wrong number is replaced free within 48 hours on paid plans.</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
            HR roles and industries we cover
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                HR roles we cover
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">CHROs and HR heads</li>
                <li className="tick">HR directors and VPs of HR</li>
                <li className="tick">Talent acquisition and recruitment heads</li>
                <li className="tick">Learning and development heads</li>
                <li className="tick">Compensation and benefits heads</li>
                <li className="tick">People operations and HR business partners</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Where we find them
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">IT services, SaaS and technology</li>
                <li className="tick">Manufacturing and industrial companies</li>
                <li className="tick">Banking, lending and insurance</li>
                <li className="tick">Healthcare and hospital groups</li>
                <li className="tick">Retail, logistics and staffing</li>
                <li className="tick">Mid-market companies beyond the major cities</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <RegularDelivery text="Companies hire, train and renew policies through the year. Our team can send you new HR contacts every week, every 2 weeks or every month, as per your requirements." />

      <SixLayers
        section="relative z-10 border-t border-line bg-surface"
        intro="People change roles in HR, so our team verifies six points on every contact."
        texts={[
          "An HR head or CHRO, or the exact HR role you choose.",
          "Companies with enough employees to need what you sell.",
          "HR teams in one city, such as Bengaluru, or across India.",
          "IT companies, factories, hospitals or staffing firms, as you need.",
          "Companies you already serve are left out when you send us the list.",
          "The number and email reach that HR person, not a careers inbox.",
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
              Which HR head do you want to speak to first?
            </h2>
            <p className="mt-2 text-soft text-base leading-relaxed">
              Ask for 10 free HR mobile numbers built to your target, check them yourself, then decide.
            </p>
          </div>
          <div className="relative z-10 mt-2 md:mt-0 shrink-0">
            <Link
              to="/SampleList"
              className="inline-block px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
            >
              Get 10 free HR mobile numbers
            </Link>
          </div>
        </div>
      </section>
      <RelatedGuides
        heading="Related lists"
        links={[
          { name: "CXO database India", path: "/cxo-database-india" },
          { name: "CEO database", path: "/ceo-database" },
          { name: "COO database", path: "/coo-database" },
          { name: "CFO database", path: "/cfo-database" },
          { name: "Done-for-you lead lists", path: "/done-for-you-lead-lists" },
          { name: "Pricing", path: "/Pricing" },
        ]}
      />
    </div>
  );
}
