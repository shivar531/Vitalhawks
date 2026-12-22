import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

const faqs = [
  {
    q: "Do your lists include direct mobile numbers?",
    a: "Yes. VitalHawks is a mobile-number focused company: every lead is built around the decision-maker's direct mobile number, human-verified, with their work email alongside.",
  },
  {
    q: "What happens if a mobile number is wrong?",
    a: "On paid plans, any direct mobile number that turns out to be wrong is replaced free. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
  },
  {
    q: "Does LinkedIn Sales Navigator give you email addresses?",
    a: "No. Sales Navigator shows names, titles, companies and profiles, but it does not include mobile numbers or work email addresses for your leads. Most teams add a browser extension or an email finder on top, and pay for credits on each email revealed.",
  },
  {
    q: "Can I export a Sales Navigator lead list to Excel or CSV?",
    a: "Not natively. Sales Navigator has no built-in export of saved lead lists to a spreadsheet. Third-party scrapers and extensions do it, but LinkedIn's User Agreement does not allow scraping or automated tools, and accounts that use them can be restricted. You don't need to scrape anything to work with VitalHawks: you send us your search criteria, not an export.",
  },
  {
    q: "How do I get a list with emails that matches my Sales Navigator search?",
    a: "Write down the filters you already use - job titles, seniority, industry, company size and country (US, UK or UAE). Send those to VitalHawks. We build the list from scratch to the same criteria and human-verify every direct mobile number and work email before delivery, with a 100% accuracy guarantee: every wrong number replaced free.",
  },
  {
    q: "How much does it cost?",
    a: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, down to ₹24 a lead on bigger packs. No seats, no credits and no extension to install - you pay for the verified leads and keep the file.",
  },
  {
    q: "Can I test it before paying?",
    a: "Yes. Send your criteria and we build 10 verified leads to it for free. Run them through your own email verifier and compare them with what your current extension gives you, then decide.",
  },
  {
    q: "Do I still need Sales Navigator?",
    a: "Keep it if your reps use it for research, InMail and account alerts - it is good at that. A custom list covers the part Sales Navigator doesn't: a clean file of the right people with verified work emails, ready for your email tool or CRM.",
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
  {
    label: "What you do",
    ext: "Run searches, install an extension, reveal emails one by one or in batches",
    list: "Send your filters once",
  },
  {
    label: "How you pay",
    ext: "Sales Navigator seat plus extension seats or credits",
    list: "₹29 per lead (India) or ₹36, about $0.40 (international), no seats",
  },
  {
    label: "Who verifies emails",
    ext: "The tool's automated check; you re-verify before sending",
    list: "Human-verified before delivery, 100% accuracy guarantee (every wrong number replaced free)",
  },
  {
    label: "LinkedIn account risk",
    ext: "Scraping and automation are against LinkedIn's User Agreement",
    list: "None - no scraping, no extension on your account",
  },
  {
    label: "What you own",
    ext: "Whatever you exported before credits ran out",
    list: "The full file, yours to keep",
  },
  {
    label: "Best for",
    ext: "Reps who research accounts daily inside LinkedIn",
    list: "Teams that know their ICP and want a ready list for one market",
  },
];

export default function SalesNavigatorEmailList() {
  useSeo({
    title: "Sales Navigator Leads With Direct Mobiles & Emails | From ₹24",
    description:
      "Sales Navigator shows no mobile numbers or work emails and has no export. Send us the same filters and get human-verified direct mobiles and emails from ₹24 a lead. 10 free.",
    path: "/sales-navigator-email-list",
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
          Sales Navigator + direct mobiles
        </p>
        <h1 className="text-4xl sm:text-5xl font-semibold leading-tight text-center">
          Sales Navigator leads with{" "}
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
            direct mobile numbers
          </span>
          , without scraping
        </h1>
        <p className="mt-6 text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed text-center">
          You've built the perfect Sales Navigator search. So how do you get mobile numbers and emails for 500 people without paying credits one profile at a time?
        </p>

        <div className="mt-10 rounded-2xl border border-purple-500/30 bg-purple-500/5 p-6 sm:p-8">
          <p className="text-sm uppercase tracking-widest text-purple-300 mb-3">
            Short answer
          </p>
          <p className="text-gray-200 text-lg leading-relaxed">
            LinkedIn Sales Navigator does not show mobile numbers or work email addresses, and has no built-in way to export your lead lists. Instead of scraping it,
            send VitalHawks the same filters you use there - titles, industry,
            company size and country - and we build that list for the US, UK or UAE around each person's direct mobile number, with their work email alongside, all human-verified, with a 100% accuracy guarantee: wrong mobile numbers are replaced free on paid plans, and US mobiles are checked against the National Do Not Call Registry.
            It costs ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, and you can
            get 10 free verified leads first.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link
              to="/SampleList"
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium text-center shadow-md hover:scale-105 transition"
            >
              Get 10 free verified leads
            </Link>
            <Link
              to="/Pricing"
              className="px-6 py-3 rounded-lg border border-white/20 text-white text-sm font-medium text-center hover:bg-white/5 transition"
            >
              See pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Why emails are missing */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-6">
            Why your Sales Navigator search ends without emails
          </h2>
          <div className="space-y-4 text-gray-300 leading-relaxed">
            <p>
              Sales Navigator is a research tool. It is very good at finding
              the right people - you can filter by title, seniority, industry,
              headcount and region and save the results as lead lists. What it
              does not give you is the part your email tool needs: a verified
              work email for each person, in a file.
            </p>
            <p>
              So most teams bolt something on. An extension scrapes the list, an
              email finder guesses or looks up each address, and every reveal
              costs a credit. Then someone still has to re-verify the file
              before the first send, because a lot of those "verified" emails
              bounce.
            </p>
            <p>
              I saw this for years working around B2B contact data: good sales
              teams sending to emails marked verified that still bounced, and
              paying for it in domain reputation long after the list was
              forgotten. That is the one problem VitalHawks is built to fix.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-8">
            Turn your Sales Navigator filters into a verified list
          </h2>
          <ol className="space-y-6">
            <li className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold text-purple-300 mb-2">
                1. Copy your filters, not your leads
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Note the job titles, seniority, industry, company size and
                country (US, UK or UAE) from the search you already trust. Add
                anything you'd exclude - current customers, competitors, a
                company size you don't sell to.
              </p>
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold text-purple-300 mb-2">
                2. Get 10 free verified leads to that brief
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                We build a 10-lead sample from scratch to your criteria. Check
                them against your own verifier and a quick LinkedIn look-up:
                right person, right title, email that lands.
              </p>
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold text-purple-300 mb-2">
                3. Get the full list and send from your own tool
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                If the sample holds up, we build the full list - every direct mobile number and work email human-verified before delivery. You load the file into
                your email tool or CRM. Nothing runs on your LinkedIn account.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* Comparison table */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-8">
            Extension + credits vs a custom verified list
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-sm text-left">
              <thead className="bg-white/5 text-gray-300">
                <tr>
                  <th className="p-4 font-medium"></th>
                  <th className="p-4 font-medium">
                    Sales Navigator + email extension
                  </th>
                  <th className="p-4 font-medium text-purple-300">
                    VitalHawks custom list
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-t border-white/10">
                    <th className="p-4 font-medium text-gray-300 align-top">
                      {r.label}
                    </th>
                    <td className="p-4 text-gray-400 align-top">{r.ext}</td>
                    <td className="p-4 text-gray-200 align-top">{r.list}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-gray-500 text-sm">
            Sales Navigator is still the better choice for day-to-day account
            research, InMail and job-change alerts. Many teams keep it for that
            and use a custom list for the outbound file.
          </p>
        </div>
      </section>

      {/* Related */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl font-semibold mb-6">Related</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <li><Link to="/sales-head-database" className="text-purple-300 hover:underline">Sales head contact lists</Link></li>
            <li><Link to="/apollo-alternative" className="text-purple-300 hover:underline">Apollo alternative</Link></li>
            <li><Link to="/kaspr-alternative" className="text-purple-300 hover:underline">Kaspr alternative</Link></li>
            <li><Link to="/lusha-alternative" className="text-purple-300 hover:underline">Lusha alternative</Link></li>
            <li><Link to="/done-for-you-lead-lists" className="text-purple-300 hover:underline">Done-for-you lead lists</Link></li>
            <li><Link to="/Pricing" className="text-purple-300 hover:underline">Pricing</Link></li>
          </ul>
        </div>
      </section>

      {/* FAQ - answers always in the HTML */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-8">Questions</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-white/10 bg-white/5 p-5"
              >
                <summary className="cursor-pointer font-medium text-gray-100 list-none flex justify-between gap-4">
                  {f.q}
                  <span className="text-purple-300 group-open:rotate-45 transition">+</span>
                </summary>
                <p className="mt-3 text-gray-400 text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-semibold mb-4">
            Would it be a bad idea to test it on your own Sales Navigator search?
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            Send the filters you already use. We'll build 10 verified leads to
            them for free - compare them with what your extension gives you and
            keep whichever holds up.
          </p>
          <Link
            to="/SampleList"
            className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition"
          >
            Get 10 free verified leads
          </Link>
        </div>
      </section>
      <RelatedGuides
        links={[
          { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
          { name: "Buy a custom B2B lead list", path: "/buy-b2b-lead-list" },
          { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
          { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
        ]}
      />
    </div>
  );
}
