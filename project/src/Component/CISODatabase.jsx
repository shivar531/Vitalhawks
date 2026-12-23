import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

const faqs = [
  {
    q: "What is a CISO contact list?",
    a: "A list of the people who own information security at the companies you sell to: CISOs, CSOs, VPs and Heads of Security and IT security directors. From VitalHawks, each contact comes with their name, job title, company, direct mobile number and a verified work email, built to your target industries, company sizes and countries.",
  },
  {
    q: "Which titles do you include besides CISO?",
    a: "Chief Security Officer (CSO), VP or Head of Information Security, IT Security Director, Head of Cyber Risk, and at smaller companies the IT head or CIO who owns the security budget. You tell us which of these count for your product; we build to that.",
  },
  {
    q: "Do I get direct mobile numbers for CISOs?",
    a: "Yes. VitalHawks is mobile-number focused: every lead is built around the decision-maker's direct mobile number, with a verified work email alongside. Wrong mobile numbers are replaced free on paid plans, and US mobiles are checked against the National Do Not Call Registry.",
  },
  {
    q: "How much does a CISO list cost?",
    a: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. There are no seats, credits or annual contract, and you do not pay extra for the mobile number. You can test 10 free verified leads built to your brief first.",
  },
  {
    q: "How fast can I get the list?",
    a: "Send us your brief and we deliver up to 2,000 fresh contacts a day: 1,000 leads within a day, 5,000 in about 3 days and 10,000 in about 5 days. Every contact is researched fresh for your order, not pulled from an old database.",
  },
  {
    q: "How accurate is the data?",
    a: "Every mobile number and work email is human-verified before delivery. Every list comes with a 100% accuracy guarantee: every wrong number is replaced free within 48 hours.",
  },
  {
    q: "Is this different from your cybersecurity company database?",
    a: "Yes. The cybersecurity company database is for teams selling to security vendors and MSSPs. This CISO list is for teams selling security products and services, so it finds the security owner at the companies that buy: banks, insurers, healthcare, SaaS, IT services, manufacturing and more.",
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

const titles = [
  { title: "CISO / Chief Information Security Officer", where: "Mid-size and large companies, regulated industries", note: "Usually signs off on security tools and services" },
  { title: "CSO / Chief Security Officer", where: "Enterprises that combine physical and cyber security", note: "Ask us whether your product needs CSO, CISO or both" },
  { title: "VP or Head of Information Security", where: "Companies with no C-level security role, or under a CISO", note: "Often runs the evaluation and owns the shortlist" },
  { title: "IT Security Director / Head of Cyber Risk", where: "Banks, insurers, healthcare", note: "Common in risk and compliance-led teams" },
  { title: "IT head or CIO who owns security", where: "Smaller companies with no security leader", note: "Included only if you want them" },
];

export default function CISODatabase() {
  useSeo({
    title: "CISO Contact List with Direct Mobiles | VitalHawks",
    description:
      "CISO, CSO and Head of Security contacts in India, the US, UK and UAE, built around direct mobile numbers with verified work emails. From ₹24 a lead, 10 free.",
    path: "/ciso-database",
  });

  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <p className="text-sm text-accent mb-4">
          CISO & Security Leader Contacts
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          CISO contact list,
          <br />
          <span className="">
            with direct mobile numbers.
          </span>
        </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
          What happens to a cold email sent to the one person whose job is to distrust cold email? Direct mobile numbers and verified work emails of CISOs, CSOs and Heads of Security at the companies you sell to, in India, the US, UK and UAE. Human-verified, with up to 2,000 fresh contacts delivered a day.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-sm leading-relaxed">
            VitalHawks builds custom lists of CISOs, CSOs, VPs and Heads of
            Information Security and IT security directors, led by their direct
            mobile numbers with work emails alongside, for teams selling
            security products and services into India, the US, UK and UAE. Every
            mobile number and work email is human-verified and backed by a 100%
            accuracy guarantee: every wrong number is replaced free within 48
            hours. It costs ₹29 per lead for India contacts and ₹36 (about
            $0.40) for international contacts, with no extra charge for
            mobiles, and you can get 10 verified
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

      {/* The gap */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why security leaders are hard to reach from a database
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            It sounds like your team already knows the CISO is the right buyer. The hard part is getting the right person, on the right number, before a filter does its job.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">Email is filtered on purpose</h3>
              <p className="text-soft text-sm leading-relaxed">
                Security leaders run the tools that catch unsolicited email. A direct mobile number is often the only route that reaches them in person.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">The title changes by company</h3>
              <p className="text-soft text-sm leading-relaxed">
                CISO, CSO, Head of InfoSec, or an IT head who owns security. A keyword search on "CISO" misses many of the people who actually decide.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">Phones cost extra in most tools</h3>
              <p className="text-soft text-sm leading-relaxed">
                Self-serve platforms usually charge more credits for a mobile than for an email. On a VitalHawks list the mobile is the core of every lead, at one price.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Titles table */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Which titles count as the security buyer?
          </h2>
          <p className="text-soft max-w-3xl mb-8">
            Before we build, we agree which of these titles fit your product and your target company size. This is how the list avoids filling up with analysts and engineers who cannot buy.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface text-soft">
                <tr>
                  <th className="px-4 py-3 font-semibold">Title</th>
                  <th className="px-4 py-3 font-semibold">Where you find it</th>
                  <th className="px-4 py-3 font-semibold">What to know</th>
                </tr>
              </thead>
              <tbody className="text-soft">
                {titles.map((t) => (
                  <tr key={t.title} className="border-t border-line">
                    <td className="px-4 py-3 text-ink">{t.title}</td>
                    <td className="px-4 py-3">{t.where}</td>
                    <td className="px-4 py-3">{t.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* What you get + who it's for */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">What you get</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">In every lead</h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Direct mobile number of the security leader</li>
                <li className="tick">Verified work email</li>
                <li className="tick">Name, job title and company</li>
                <li className="tick">Human-verified, 100% accuracy guarantee: wrong numbers replaced free</li>
                <li className="tick">US mobiles checked against the National Do Not Call Registry</li>
                <li className="tick">₹29 per lead (India) or ₹36, about $0.40 (international), mobile included</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">Built for teams selling</h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Security software: endpoint, identity, cloud, email security</li>
                <li className="tick">Managed security services, SOC and MDR providers</li>
                <li className="tick">Penetration testing, audit and compliance services</li>
                <li className="tick">GRC, risk and privacy tools</li>
                <li className="tick">Security training and awareness programs</li>
                <li className="tick">Agencies running outbound for security vendors</li>
              </ul>
            </div>
          </div>

          <p className="mt-8 text-soft max-w-3xl leading-relaxed">
            Selling to security vendors and MSSPs instead of to the companies that buy from them? That is a different list: see the{" "}
            <Link to="/cybersecurity-companies-database" className="text-accent underline">
              cybersecurity company database
            </Link>
            . Need the CIO or CTO who signs off on the wider IT budget? See the{" "}
            <Link to="/cio-database" className="text-accent underline">
              CIO database
            </Link>
            .
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Common questions</h2>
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
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">
              Would it be a bad idea to call 10 CISOs from your own target list first?
            </h2>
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
          { name: "Cybersecurity company database", path: "/cybersecurity-companies-database" },
          { name: "CIO database", path: "/cio-database" },
          { name: "B2B contact lists by role", path: "/b2b-contact-lists-by-role" },
          { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
          { name: "Pricing", path: "/Pricing" },
        ]}
      />
    </div>
  );
}
