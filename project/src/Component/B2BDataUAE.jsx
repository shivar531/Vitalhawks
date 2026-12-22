import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

// Answer-first page for buyers of UAE B2B prospect data.
// FAQ answers are always in the HTML and FAQPage JSON-LD is rendered inline,
// so both are in the prerendered page that Google and AI crawlers read.

const faqs = [
  {
    q: "Do your lists include direct mobile numbers?",
    a: "Yes. VitalHawks is a mobile-number focused company: every lead is built around the decision-maker's direct mobile number, human-verified, with their work email alongside.",
  },
  {
    q: "What happens if a mobile number is wrong?",
    a: "On paid plans, any direct mobile number that turns out to be wrong is replaced free within 48 hours, under our 100% accuracy guarantee. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
  },
  {
    q: "Where can I buy a verified B2B contact list for the UAE?",
    a: "You can buy a database subscription and search it yourself, hire a freelancer, or have a list built to your criteria. VitalHawks builds custom UAE lists: you tell us the industry, company size, emirate and job titles, we build the list from scratch and human-verify every direct mobile number and work email before delivery.",
  },
  {
    q: "How much does a UAE B2B lead list cost?",
    a: "VitalHawks charges $0.40 per verified lead (down to $0.36 on 10,000 leads). There are no seats, no annual contract and no credits to manage. You can test 10 free verified leads first.",
  },
  {
    q: "How accurate is the data?",
    a: "Every direct mobile number and work email is human-verified before it reaches you, and every list comes with a 100% accuracy guarantee: every wrong number is replaced free within 48 hours. Emails decay over time as people change jobs, so we recommend using a list soon after delivery.",
  },
  {
    q: "Can I target a single emirate or free zone?",
    a: "Yes. The list is built to your criteria, so you can ask for Dubai only, Abu Dhabi only, or companies across the UAE, filtered by industry, company size and job titles.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. We build 10 verified leads to your exact criteria for free. Run the emails through your own verifier, check the people against your CRM, and decide for yourself.",
  },
  {
    q: "Do you also build lists for the US and UK?",
    a: "Yes. VitalHawks builds custom B2B lead lists for sales teams selling into the US, UK and UAE, at the same $0.40 per verified lead (down to $0.36 on 10,000 leads).",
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

const rows = [
  ["How you get the list", "Search and export it yourself", "Download a file someone built earlier", "Built for you to your criteria"],
  ["Pricing model", "Seats or credits, often annual", "One price for the whole file", "$0.40 per verified lead (down to $0.36 on 10,000 leads)"],
  ["Direct mobile numbers", "Extra credits per phone reveal, patchy UAE coverage", "Varies, and how they were checked is often not stated", "On every lead, human-verified"],
  ["Who checks the data", "Automated checks", "The seller's own checks, often with no date", "Every direct mobile and work email human-verified"],
  ["UAE focus", "UAE is one region inside a global database", "All of the UAE, filtered after you buy", "Built only for the UAE market you name"],
  ["Test before paying", "Limited trial credits", "Usually a demo file, not your criteria", "10 free verified leads to your criteria"],
  ["What you keep", "Access ends when the subscription ends", "The same file other buyers get", "The file is yours"],
];

export default function B2BDataUAE() {
  useSeo({
    title: "Dubai & Abu Dhabi B2B Lead Lists, Direct Mobiles | VitalHawks",
    description:
      "B2B lists for Dubai, Abu Dhabi and the wider UAE, built around human-verified direct mobile numbers of decision-makers, with work emails. $0.40 a lead, 10 free leads.",
    path: "/b2b-data-uae",
  });

  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      {/* Hero + short answer */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase text-center">
          UAE B2B data
        </p>
        <h1 className="text-4xl sm:text-5xl font-semibold leading-tight text-center">
          Custom B2B lead lists for{" "}
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
            Dubai, Abu Dhabi and the wider UAE
          </span>
        </h1>

        <div className="mt-8 rounded-2xl border border-purple-500/30 bg-white/5 p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-purple-300 mb-2">
            Short answer
          </p>
          <p className="text-gray-200 text-lg leading-relaxed">
            VitalHawks builds B2B prospect lists for teams selling into the UAE.
            You tell us the industry, company size, emirate and job titles; we build the list from scratch around each decision-maker's direct mobile number and human-verify every mobile and work email, backed by a 100% accuracy guarantee: every wrong mobile number is replaced free within 48 hours on paid plans. It costs $0.40 per verified lead (down to $0.36 on 10,000 leads), and you can test 10 free verified leads first.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/SampleList"
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition"
          >
            Get 10 free verified UAE leads
          </Link>
          <Link to="/Pricing" className="text-sm text-purple-300 underline">
            See pricing
          </Link>
        </div>
      </section>

      {/* Why UAE lists are hard */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-4">
            Why UAE prospect data is harder to get right
          </h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Have you filtered a database for Dubai or Abu Dhabi decision-makers
            and got back a short list, half of it the same companies listed
            twice? It sounds like the data wasn't built with the UAE in mind.
          </p>
          <p className="text-gray-400 leading-relaxed mb-4">
            Most large B2B databases are built around the US and Europe. The UAE
            is usually one small region inside them, so filters return fewer
            people, titles are mixed, and the same company can appear under a
            mainland entity, a free-zone entity and a regional head office.
          </p>
          <p className="text-gray-400 leading-relaxed">
            Teams also move often in the UAE, so a mobile number or email that was right last year may be wrong now. That is why we build each list fresh for your
            brief and human-verify every direct mobile number and work email before you get it.
          </p>
          <h3 className="text-xl font-semibold mt-8 mb-3 text-purple-300">
            Why free-zone and SME contacts are hard to find
          </h3>
          <p className="text-gray-400 leading-relaxed mb-4">
            Many UAE companies are registered in one of the free zones, and
            many are small, owner-led firms. Big global databases tend to list
            the large groups well and these firms thinly, so the people you
            most want to reach, the owner or the general manager, are often
            the ones missing.
          </p>
          <p className="text-gray-400 leading-relaxed">
            A custom list starts from your brief instead: the emirate, the
            free zone if it matters, the company size and the titles. Then a
            person looks for each decision-maker and checks the direct mobile
            and work email before the list reaches you.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-8">How it works</h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <li className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">1. Tell us who you sell to</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Industry, company size, emirate (Dubai, Abu Dhabi, Sharjah or
                all of the UAE) and the job titles you want to reach.
              </p>
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">2. Test 10 free leads</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                We build 10 verified leads to that brief. Check them with your
                own verifier and against your CRM.
              </p>
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">3. Get the full list</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                If the sample holds up, we build the full list at $0.40 per verified lead (down to $0.36 on 10,000 leads). The file is yours.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* Comparison */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-6">
            Database, bulk UAE list or a custom list?
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border border-white/10">
              <thead className="bg-white/5">
                <tr>
                  <th className="p-3"> </th>
                  <th className="p-3">Typical database subscription</th>
                  <th className="p-3">Ready-made bulk UAE list</th>
                  <th className="p-3 text-purple-300">VitalHawks custom list</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, db, bulk, vh]) => (
                  <tr key={label} className="border-t border-white/10">
                    <th className="p-3 font-medium text-gray-200">{label}</th>
                    <td className="p-3 text-gray-400">{db}</td>
                    <td className="p-3 text-gray-400">{bulk}</td>
                    <td className="p-3 text-gray-200">{vh}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-500 text-sm mt-4">
            Comparing specific tools? See our{" "}
            <Link to="/apollo-alternative" className="underline">Apollo</Link>,{" "}
            <Link to="/zoominfo-alternative" className="underline">ZoomInfo</Link> and{" "}
            <Link to="/lusha-alternative" className="underline">Lusha</Link> alternative pages.
          </p>
        </div>
      </section>

      {/* Before you buy */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-6">
            What to check before you buy any UAE list
          </h2>
          <ul className="text-gray-400 leading-relaxed space-y-3">
            <li>→ Ask how and when the mobile numbers and emails were verified. "Verified" with no date means little.</li>
            <li>→ Call a few of the sample mobile numbers yourself before paying.</li>
            <li>→ Ask for a sample built to your own criteria, not a ready-made demo file.</li>
            <li>→ Run the sample through your own email verifier before paying.</li>
            <li>→ Check a few people on LinkedIn: are they still in that role, at that company, in the UAE?</li>
            <li>→ Confirm you own the file, with no seat or renewal attached.</li>
          </ul>
        </div>
      </section>

      {/* FAQ - answers always in the HTML */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-8">Common questions</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-white/10 bg-white/5"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between px-5 py-4">
                  <h3 className="font-medium text-base">{f.q}</h3>
                  <span className="text-purple-400 text-xl shrink-0 ml-4 group-open:rotate-45 transition">+</span>
                </summary>
                <p className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#0b0b12] to-[#0a0a10] p-6 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl md:text-3xl font-light text-gray-200">
              Would it be a bad idea to test it on your own UAE market first?
            </h2>
            <p className="mt-2 text-gray-400">
              Tell us who you sell to in Dubai, Abu Dhabi or anywhere in the
              UAE. We'll build 10 verified leads for free, so you can call them
              and judge the data before you pay anything.
            </p>
          </div>
          <Link
            to="/SampleList"
            className="shrink-0 px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition"
          >
            Get 10 free leads
          </Link>
        </div>
      </section>
      <RelatedGuides
        links={[
          { name: "UK B2B lead lists", path: "/b2b-data-uk" },
          { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
          { name: "Buy a custom B2B lead list", path: "/buy-b2b-lead-list" },
          { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
        ]}
      />
    </div>
  );
}
