import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

// Answer-first page for "direct dial vs mobile number", "what is a direct
// dial", "mobile vs switchboard". Tool vendors (Skipcall, Cognism, ZoomInfo,
// Tomba, Prospeo) own these definition queries and all end in "use our
// platform/dialer". This page answers the definition, then explains what a
// buyer should check in a list they are paying for. No connect-rate figures
// are claimed (none confirmed for VitalHawks; third-party stats left out).
// FAQ answers are always in the HTML and the FAQPage JSON-LD is rendered
// inline so it is in the prerendered page.

const faqs = [
  {
    q: "What is a direct dial number?",
    a: "A direct dial is a phone number that rings one person's desk line without going through a receptionist or phone menu. It reaches the right desk, but when the person is away, working remotely or has changed roles, the call usually goes to voicemail or to whoever sits there now.",
  },
  {
    q: "Is a direct dial the same as a mobile number?",
    a: "No. A direct mobile is the person's own cell phone, which they usually carry with them. A direct dial is a fixed desk line at their company. Many data providers count both as 'direct dials', so ask a seller which one you are actually getting for each contact.",
  },
  {
    q: "Which is better for cold calling, a mobile or a direct dial?",
    a: "For reaching a decision-maker in person, a direct mobile is usually better because it is the phone they carry, with no receptionist in between. A direct dial is the next best, and a switchboard number is the weakest because a gatekeeper or menu answers first. Check the calling rules in your country before calling mobiles.",
  },
  {
    q: "How can I tell if a number in my list is a mobile or a landline?",
    a: "Look for a phone-type column in the file. If there is none, run the numbers through a carrier or line-type lookup service, which reports mobile, landline or VoIP for each number. A fast manual check is to dial a sample: a mobile is answered by the person, a switchboard by reception or a menu.",
  },
  {
    q: "What is a switchboard or HQ number?",
    a: "It is the company's main line, answered by a receptionist or an automated menu. It is easy to find on a company's website, so it adds little value to a paid list. Bulk lists often fill their 'phone' column with switchboard numbers.",
  },
  {
    q: "How much does a B2B lead with a direct mobile cost?",
    a: "Data platforms usually charge extra credits for each phone reveal on top of seat fees. At VitalHawks a custom list costs $1.25 per verified lead on the 3,000-lead plan, and each lead includes the decision-maker's direct mobile number and work email, checked by hand.",
  },
  {
    q: "Can I test VitalHawks first?",
    a: "Yes. We build 10 verified leads to your criteria for free, each with a direct mobile number and work email. Dial them next to any other list you are testing and keep whichever works better for you.",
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
    what: "The person's own cell phone",
    answers: "The person, wherever they are",
    stale: "When they change phone number",
    use: "First choice for cold calling decision-makers",
  },
  {
    type: "Direct dial (desk line)",
    what: "A fixed line that rings one desk",
    answers: "The person when at their desk; voicemail otherwise",
    stale: "When they move desk, go remote or leave the company",
    use: "Good second number, especially for office-based roles",
  },
  {
    type: "Switchboard / HQ line",
    what: "The company's main number",
    answers: "Reception or an automated menu",
    stale: "Rarely, but it never reaches the person directly",
    use: "Last resort; ask to be put through",
  },
];

const checks = [
  {
    check: "Is there a phone-type column?",
    why: "A list that labels each number as mobile, direct dial or HQ lets you route mobiles to your best callers. No label usually means a mix.",
  },
  {
    check: "How many numbers repeat across contacts?",
    why: "The same number on many contacts at one company is almost always the switchboard, not a direct line.",
  },
  {
    check: "Does the number's country match the contact's?",
    why: "A UK contact with a US head-office number is a sign the number belongs to the company, not the person.",
  },
  {
    check: "Who picks up when you dial a sample?",
    why: "Dial 10-20 numbers. Count the named person, the wrong person, reception and dead lines. This beats any vendor's coverage claim.",
  },
  {
    check: "What happens to wrong numbers?",
    why: "Ask the seller in writing whether wrong mobiles are replaced. On VitalHawks paid plans, any wrong mobile number is replaced free.",
  },
];

export default function DirectDialVsMobile() {
  useSeo({
    title: "Direct Dial vs Mobile Number: Which Reaches Buyers? | VitalHawks",
    description:
      "A direct mobile reaches the person, a direct dial reaches their desk, a switchboard reaches reception. What each means in a B2B list, how to check yours, and 10 free leads to test.",
    path: "/direct-dial-vs-mobile",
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
          Phone data explained
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold leading-tight text-center">
          Direct dial vs mobile number: what is the difference?
        </h1>

        <div className="mt-8 rounded-2xl border border-purple-500/30 bg-white/[0.03] p-6 sm:p-8">
          <p className="text-sm uppercase tracking-widest text-purple-300 mb-3">
            Short answer
          </p>
          <p className="text-lg text-gray-200 leading-relaxed">
            A <strong>direct mobile</strong> is the person's own cell phone, so
            the person you want usually answers. A <strong>direct dial</strong>{" "}
            is a desk line that rings at their desk and often goes to voicemail
            when they are away. A <strong>switchboard</strong> number reaches
            reception or a phone menu first. For cold calling decision-makers,
            a hand-verified direct mobile is the number worth paying for, so
            ask any list seller which type you are getting.
          </p>
          <p className="text-gray-300 leading-relaxed mt-4">
            VitalHawks builds custom lists for the US, UK and UAE around each
            decision-maker's direct mobile number, with their work email
            alongside, at $1.25 per verified lead on the 3,000-lead plan. Test
            10 free leads and dial them yourself.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link
              to="/SampleList"
              className="inline-block text-center px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 font-medium"
            >
              Get 10 free verified leads
            </Link>
            <Link
              to="/b2b-mobile-number-list"
              className="inline-block text-center px-6 py-3 rounded-full border border-white/20 text-gray-200"
            >
              Buy a B2B mobile number list
            </Link>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-3">
          Direct mobile vs direct dial vs switchboard, side by side
        </h2>
        <p className="text-gray-400 mb-8 max-w-3xl">
          All three are sold as "phone numbers". The type decides who picks up
          and how fast the number goes out of date.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-gray-300">
              <tr>
                <th className="p-4">Number type</th>
                <th className="p-4">What it is</th>
                <th className="p-4">Who answers</th>
                <th className="p-4">Goes stale when</th>
                <th className="p-4">Best use</th>
              </tr>
            </thead>
            <tbody>
              {numberTypes.map((n) => (
                <tr key={n.type} className="border-t border-white/10 text-gray-300">
                  <td className="p-4 font-medium text-white">{n.type}</td>
                  <td className="p-4">{n.what}</td>
                  <td className="p-4">{n.answers}</td>
                  <td className="p-4">{n.stale}</td>
                  <td className="p-4">{n.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Why the label matters */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
          Why "direct dial" on a data sheet can mean three things
        </h2>
        <div className="space-y-4 text-gray-300 leading-relaxed">
          <p>
            Data providers do not use the same words. Some call any number
            that skips reception a "direct dial", whether it is a mobile or a
            desk line. Others list the company's main number in the same
            column. Before you compare prices, ask each seller three questions:
            which numbers are mobiles, who checked them, and what happens when
            one is wrong.
          </p>
          <p>
            Since more people work away from their desks, a desk line is more
            likely to ring an empty office. That is why sales teams that cold
            call decision-makers ask for the person's mobile first and treat
            the desk line as a backup.
          </p>
        </div>
      </section>

      {/* How to check a list */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-3">
          How to check the number types in a list you bought
        </h2>
        <p className="text-gray-400 mb-8 max-w-3xl">
          Five checks you can run on any file in under an hour, before your
          reps start dialling.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-gray-300">
              <tr>
                <th className="p-4">Check</th>
                <th className="p-4">What it tells you</th>
              </tr>
            </thead>
            <tbody>
              {checks.map((c) => (
                <tr key={c.check} className="border-t border-white/10 text-gray-300">
                  <td className="p-4 font-medium text-white">{c.check}</td>
                  <td className="p-4">{c.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-300 leading-relaxed mt-6">
          For a fuller dial-test scorecard, see{" "}
          <Link to="/b2b-mobile-number-list" className="text-purple-300 underline">
            how to buy a B2B mobile number list
          </Link>
          , and for what "verified" should mean, read{" "}
          <Link to="/verified-email-accuracy" className="text-purple-300 underline">
            what 95% verified accuracy means
          </Link>
          .
        </p>
      </section>

      {/* Calling rules */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
          Check the calling rules before you dial mobiles
        </h2>
        <ul className="space-y-3 text-gray-300">
          <li>
            • <strong className="text-white">US:</strong> check numbers against
            the National Do Not Call Registry before calling. VitalHawks checks
            US mobile numbers against it before delivery.
          </li>
          <li>
            • <strong className="text-white">UK:</strong> screen any list
            against TPS and CTPS before calling. See{" "}
            <Link to="/b2b-data-uk" className="text-purple-300 underline">
              UK B2B lead lists
            </Link>
            .
          </li>
          <li>
            • <strong className="text-white">UAE:</strong> check the rules that
            apply to your business before calling. See{" "}
            <Link to="/b2b-data-uae" className="text-purple-300 underline">
              UAE B2B lead lists
            </Link>
            .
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
          <li>• Built to your industry, company size, country and job titles, for the US, UK or UAE</li>
          <li>• 95% accuracy at delivery; wrong mobiles replaced free on paid plans</li>
          <li>• $1.25 per verified lead on the 3,000-lead plan; no seats, no annual contract</li>
        </ul>
        <p className="text-gray-400 mt-6">
          Compare pricing models in{" "}
          <Link to="/b2b-lead-list-pricing" className="text-purple-300 underline">
            B2B lead list pricing
          </Link>
          , or see how we compare with{" "}
          <Link to="/cognism-alternative" className="text-purple-300 underline">
            Cognism
          </Link>
          ,{" "}
          <Link to="/lusha-alternative" className="text-purple-300 underline">
            Lusha
          </Link>{" "}
          and{" "}
          <Link to="/zoominfo-alternative" className="text-purple-300 underline">
            ZoomInfo
          </Link>
          .
        </p>
      </section>

      {/* FAQ - answers always in the HTML */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
          Direct dial vs mobile: FAQ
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
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 text-center">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
          Dial 10 free direct mobiles before you pay anything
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

      <RelatedGuides
        links={[
          { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
          { name: "What 95% verified accuracy means", path: "/verified-email-accuracy" },
          { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
          { name: "Buy a custom B2B lead list", path: "/buy-b2b-lead-list" },
          { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
        ]}
      />
    </div>
  );
}
