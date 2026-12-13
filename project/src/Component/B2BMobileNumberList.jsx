import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

// Answer-first page for "buy B2B mobile number list" / "purchasing leads with
// phone numbers" / "business cell phone list" / "verified direct dials".
// Platforms that own these queries (Apollo, Cognism, Unify, Lusha) all end in
// "use our platform"; this page answers as a seller of a custom list priced
// per lead. Facts used only from the confirmed offer. No connect rate is
// claimed for VitalHawks (none confirmed). FAQ answers are always in the HTML
// and the FAQPage JSON-LD is rendered inline so it is in the prerendered page.

const faqs = [
  {
    q: "Can I buy a list of B2B mobile numbers?",
    a: "Yes. You can buy access to a data platform and export mobile numbers with credits, buy a bulk phone list, or have a custom list built to your criteria. VitalHawks builds custom lists around decision-makers' direct mobile numbers, with their work emails alongside, for buyers in the US, UK and UAE.",
  },
  {
    q: "What is the difference between a direct mobile, a direct dial and a switchboard number?",
    a: "A direct mobile is the person's own cell phone, so the person you want usually answers. A direct dial is a desk line that rings at their desk, often going to voicemail when they are away. A switchboard or main line reaches a receptionist or gatekeeper first. Many lists sell all three as 'phone numbers', so ask which type you are getting.",
  },
  {
    q: "How much does a B2B mobile number list cost?",
    a: "Platforms usually charge extra credits for each phone reveal on top of seat fees, and bulk phone lists are cheap per row but rarely checked. At VitalHawks a custom list costs $1.25 per verified lead on the 3,000-lead plan, and each lead includes the decision-maker's direct mobile number and work email.",
  },
  {
    q: "How are the mobile numbers verified?",
    a: "Every direct mobile number and work email is checked by hand before delivery, with 95% accuracy at delivery. On paid plans, any mobile number that turns out to be wrong is replaced free.",
  },
  {
    q: "Is it legal to cold call B2B mobile numbers?",
    a: "Rules depend on the country, so check the ones that apply to you. In the US, numbers should be checked against the National Do Not Call Registry before calling; VitalHawks checks US mobile numbers against it before delivery. In the UK, screen any list against TPS and CTPS before calling. This is general information, not legal advice.",
  },
  {
    q: "How do I test a mobile number list before buying?",
    a: "Ask for a free sample built to your own criteria, then dial every number. Count how many reach the named person, how many reach the wrong person or a switchboard, and how many are dead. Divide the sample's cost by the number of right-person conversations to compare vendors fairly.",
  },
  {
    q: "Can I test VitalHawks first?",
    a: "Yes. We build 10 verified leads to your criteria for free, each with a direct mobile number and work email. Dial them alongside any other provider you are testing and keep whichever works for you.",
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

const numberTypes = [
  {
    type: "Direct mobile",
    reaches: "The person, on their own phone",
    gatekeeper: "No",
    note: "Best for cold calling decision-makers; changes when people change phones",
  },
  {
    type: "Direct dial (desk line)",
    reaches: "The person's desk phone",
    gatekeeper: "Sometimes (voicemail, assistant)",
    note: "Goes stale when they move desk or company",
  },
  {
    type: "Switchboard / main line",
    reaches: "Reception or a phone menu",
    gatekeeper: "Yes",
    note: "Often sold as a 'phone number' in bulk lists",
  },
];

const options = [
  {
    option: "Seat-based data platform",
    pay: "A licence per user plus credits for each phone reveal, often on an annual contract",
    check: "You test the numbers as you dial",
    fits: "Several reps searching for new contacts every day",
  },
  {
    option: "Lookup extension",
    pay: "Credits per profile, phones usually cost more than emails",
    check: "You",
    fits: "One-off lookups while on a LinkedIn profile",
  },
  {
    option: "Bulk phone list",
    pay: "One price for thousands of rows",
    check: "Usually nobody; mixes mobiles, desk lines and switchboards",
    fits: "Cheap tests, if you can absorb wasted dials",
  },
  {
    option: "Custom mobile list (VitalHawks)",
    pay: "$1.25 per verified lead on the 3,000-lead plan; no seats or contract",
    check: "Every direct mobile and work email checked by hand before delivery",
    fits: "One market done well, ready for your reps to dial",
  },
];

const scorecard = [
  {
    metric: "Right-person rate",
    how: "Calls answered by the named person ÷ calls answered",
    why: "Shows whether the number really belongs to the contact",
  },
  {
    metric: "Dead or wrong numbers",
    how: "Disconnected, wrong person or switchboard ÷ numbers dialled",
    why: "These are the dials you pay your reps to waste",
  },
  {
    metric: "Number type",
    how: "Count mobiles vs desk lines vs main lines in the sample",
    why: "A 'phone list' full of main lines is a gatekeeper list",
  },
  {
    metric: "Cost per right-person conversation",
    how: "Sample or list cost ÷ conversations with the named person",
    why: "The fairest way to compare a cheap list with a verified one",
  },
];

export default function B2BMobileNumberList() {
  useSeo({
    title: "Buy a B2B Mobile Number List, $1.25 a Lead | VitalHawks",
    description:
      "Buy a B2B list built around decision-makers' direct mobile numbers, checked by hand, with work emails. $1.25 a lead, US mobiles DNC-checked. 10 free leads.",
    path: "/b2b-mobile-number-list",
  });

  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      {/* Hero + short answer */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-12">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase text-center">
          B2B mobile number lists
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold leading-tight text-center">
          Buy a B2B mobile number list of decision-makers
        </h1>
        <p className="mt-6 text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed text-center">
          How many of the &quot;mobile numbers&quot; on your last list rang through to a switchboard or a dead line?
        </p>

        <div className="mt-8 rounded-2xl border border-purple-500/30 bg-white/[0.03] p-6 sm:p-8">
          <p className="text-sm uppercase tracking-widest text-purple-300 mb-3">
            Short answer
          </p>
          <p className="text-lg text-gray-200 leading-relaxed">
            You can buy B2B mobile numbers from a data platform (seats plus
            phone credits), as a bulk phone list, or as a custom list built for
            you. VitalHawks builds custom lists for the US, UK and UAE around
            each decision-maker's <strong>direct mobile number</strong>, with
            their work email alongside, all checked by hand with 95% accuracy at
            delivery. It costs <strong>$1.25 per verified lead</strong> on the
            3,000-lead plan. Wrong mobile numbers are replaced free on paid
            plans, and US mobiles are checked against the National Do Not Call
            Registry. Start with 10 free verified leads and dial them yourself.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link
              to="/SampleList"
              className="inline-block text-center px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 font-medium"
            >
              Get 10 free verified leads
            </Link>
            <Link
              to="/Pricing"
              className="inline-block text-center px-6 py-3 rounded-full border border-white/20 text-gray-200"
            >
              See full pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Number types */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-3">
          Direct mobile vs direct dial vs switchboard
        </h2>
        <p className="text-gray-400 mb-8 max-w-3xl">
          Most lists call every number a "phone number". For cold calling, the
          type of number decides who picks up.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-gray-300">
              <tr>
                <th className="p-4">Number type</th>
                <th className="p-4">Who you reach</th>
                <th className="p-4">Gatekeeper?</th>
                <th className="p-4">Worth knowing</th>
              </tr>
            </thead>
            <tbody>
              {numberTypes.map((n) => (
                <tr key={n.type} className="border-t border-white/10 text-gray-300">
                  <td className="p-4 font-medium text-white">{n.type}</td>
                  <td className="p-4">{n.reaches}</td>
                  <td className="p-4">{n.gatekeeper}</td>
                  <td className="p-4">{n.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Ways to buy */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-3">
          Four ways to buy leads with mobile numbers
        </h2>
        <p className="text-gray-400 mb-8 max-w-3xl">
          Each option fits a different team. Compare them on who checks the
          numbers and what you pay for each mobile you can actually dial.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-gray-300">
              <tr>
                <th className="p-4">Option</th>
                <th className="p-4">What you pay for</th>
                <th className="p-4">Who checks the numbers</th>
                <th className="p-4">Fits when</th>
              </tr>
            </thead>
            <tbody>
              {options.map((o) => (
                <tr key={o.option} className="border-t border-white/10 text-gray-300">
                  <td className="p-4 font-medium text-white">{o.option}</td>
                  <td className="p-4">{o.pay}</td>
                  <td className="p-4">{o.check}</td>
                  <td className="p-4">{o.fits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-400 mt-6">
          Comparing a specific tool? See our{" "}
          <Link to="/cognism-alternative" className="text-purple-300 underline">
            Cognism
          </Link>
          ,{" "}
          <Link to="/lusha-alternative" className="text-purple-300 underline">
            Lusha
          </Link>
          ,{" "}
          <Link to="/kaspr-alternative" className="text-purple-300 underline">
            Kaspr
          </Link>{" "}
          and{" "}
          <Link to="/zoominfo-alternative" className="text-purple-300 underline">
            ZoomInfo
          </Link>{" "}
          alternative pages, or read{" "}
          <Link to="/custom-lead-list-vs-database" className="text-purple-300 underline">
            custom list vs database
          </Link>
          .
        </p>
      </section>

      {/* Dial-test scorecard */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-3">
          Test any mobile list with a dial-test scorecard
        </h2>
        <p className="text-gray-400 mb-8 max-w-3xl">
          Do not judge a phone list by its database size. Get a small sample
          built to your own criteria, dial every number, and fill in these four
          lines for each vendor you are testing.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-gray-300">
              <tr>
                <th className="p-4">What to measure</th>
                <th className="p-4">How to work it out</th>
                <th className="p-4">Why it matters</th>
              </tr>
            </thead>
            <tbody>
              {scorecard.map((s) => (
                <tr key={s.metric} className="border-t border-white/10 text-gray-300">
                  <td className="p-4 font-medium text-white">{s.metric}</td>
                  <td className="p-4">{s.how}</td>
                  <td className="p-4">{s.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-300 leading-relaxed mt-6">
          Our 10 free leads are made for exactly this test: run them through
          the scorecard next to any other provider and keep whichever does
          better on your own numbers. More on what "verified" should mean is in{" "}
          <Link to="/verified-email-accuracy" className="text-purple-300 underline">
            what 95% verified accuracy means
          </Link>
          .
        </p>
      </section>

      {/* Calling rules */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
          Check the calling rules for each country
        </h2>
        <ul className="space-y-3 text-gray-300">
          <li>
            • <strong className="text-white">US:</strong> check numbers against
            the National Do Not Call Registry before calling. VitalHawks checks
            US mobile numbers against it before delivery.
          </li>
          <li>
            • <strong className="text-white">UK:</strong> screen any list
            against TPS (individuals, sole traders and some partnerships) and
            CTPS (companies) before calling. See the{" "}
            <Link to="/b2b-data-uk" className="text-purple-300 underline">
              UK B2B lead lists
            </Link>{" "}
            page.
          </li>
          <li>
            • <strong className="text-white">UAE:</strong> check the rules that
            apply to your business before calling. See the{" "}
            <Link to="/b2b-data-uae" className="text-purple-300 underline">
              UAE B2B lead lists
            </Link>{" "}
            page.
          </li>
        </ul>
        <p className="text-gray-500 text-sm mt-4">
          General information, not legal advice.
        </p>
      </section>

      {/* What you get */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
          What each VitalHawks lead includes
        </h2>
        <ul className="space-y-3 text-gray-300">
          <li>• The decision-maker's direct mobile number, checked by hand</li>
          <li>• Their verified work email alongside</li>
          <li>• Their name, job title and company</li>
          <li>• Built to your industry, company size, country and job titles, for the US, UK or UAE</li>
          <li>• 95% accuracy at delivery; wrong mobiles replaced free on paid plans</li>
          <li>• $1.25 per verified lead on the 3,000-lead plan; no seats, no annual contract, you keep the file</li>
        </ul>
        <p className="text-gray-400 mt-6">
          See how this compares with other pricing models in{" "}
          <Link to="/b2b-lead-list-pricing" className="text-purple-300 underline">
            B2B lead list pricing
          </Link>{" "}
          or read{" "}
          <Link to="/buy-b2b-lead-list" className="text-purple-300 underline">
            how to buy a custom B2B lead list
          </Link>
          .
        </p>
      </section>

      {/* Guides that answer a mobile-number buyer's next question */}
      <RelatedGuides
        heading="Before you buy mobile numbers"
        links={[
          { path: "/direct-dial-vs-mobile", name: "Direct dial vs mobile number: which reaches the person?" },
          { path: "/b2b-cold-calling-mobile-rules", name: "Can you cold call cell phones B2B? US rules" },
          { path: "/mobile-number-providers-compared", name: "B2B mobile number providers compared" },
          { path: "/waterfall-enrichment-vs-hand-verified", name: "Waterfall enrichment vs hand-verified mobiles" },
        ]}
      />

      {/* FAQ - answers always in the HTML */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
          B2B mobile number lists: FAQ
        </h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-xl border border-white/10 bg-white/[0.03] p-5"
            >
              <summary className="cursor-pointer font-medium text-white list-none">
                {f.q}
              </summary>
              <p className="mt-3 text-gray-300 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24 text-center">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
          Would it be a bad idea to dial 10 free leads before you pay anything?
        </h2>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
          Tell us who you sell to. We build 10 verified leads to your criteria
          for free, each with a direct mobile number and work email. Dial them
          and decide for yourself.
        </p>
        <Link
          to="/SampleList"
          className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 font-medium"
        >
          Get 10 free verified leads
        </Link>
      </section>
    </div>
  );
}
