import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

// Answer-first page for "buy custom B2B lead list".
// FAQ answers are always in the HTML (details/summary) and FAQPage JSON-LD is
// rendered inline so it is present in the prerendered page, not only after useEffect.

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
    q: "Where can I buy a custom B2B lead list?",
    a: "You can buy one from a data platform (self-serve, you build and export it yourself), a freelancer marketplace gig, or a done-for-you list builder like VitalHawks. With VitalHawks you send your criteria and get back a list built to them, with every direct mobile number and work email human-verified before delivery.",
  },
  {
    q: "How much does a custom B2B lead list cost?",
    a: "VitalHawks charges ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, down to ₹24 a lead on bigger packs. Prices across the market range from a few cents for bulk, unverified records to a few dollars per contact. What matters is the cost per lead you can actually reach, not the sticker price per row.",
  },
  {
    q: "Can I test the data before I buy?",
    a: "Yes. We build 10 verified leads to your exact criteria for free. Run the emails through your own verifier, check the people against LinkedIn and your CRM, and decide for yourself.",
  },
  {
    q: "How accurate are the mobile numbers and emails?",
    a: "Every direct mobile number and work email is human-verified before delivery, and every list carries a 100% accuracy guarantee: any wrong number is replaced free within 48 hours. People change jobs, so any list starts to decay after it is delivered. Use it while it is fresh.",
  },
  {
    q: "Is a custom list better than a prebuilt or bulk email list?",
    a: "A prebuilt list is sold to many buyers and is often months old. A custom list is built from scratch to your industry, company size, location and job titles, so it only holds the people you actually want to reach.",
  },
  {
    q: "Which countries do you build lists for?",
    a: "We build prospect lists for sales teams selling into the US, UK and UAE, as well as India. Tell us the region and the roles, and we build to it.",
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
  { label: "Who builds the list", platform: "You, inside the tool", gig: "One freelancer", vh: "Our team, to your brief" },
  { label: "Direct mobile numbers", platform: "Extra credits per phone reveal", gig: "Rarely included", vh: "On every lead, human-verified" },
  { label: "Verification", platform: "Automated checks", gig: "Varies by seller", vh: "Every mobile and work email human-verified" },
  { label: "Wrong numbers", platform: "Credits are usually spent either way", gig: "Rarely covered", vh: "Wrong mobiles replaced free (paid plans)" },
  { label: "Accuracy you can hold them to", platform: "Depends on the plan", gig: "Rarely stated", vh: "100% accuracy guarantee: every wrong number replaced free" },
  { label: "Pricing model", platform: "Seats, credits, annual plans", gig: "Per gig or per batch", vh: "₹29 per lead (India) or ₹36, about $0.40 (international)" },
  { label: "Try before you pay", platform: "Free tier with limits", gig: "Sometimes", vh: "10 verified leads to your criteria, free" },
];

const checks = [
  "Ask where the contacts come from and how each mobile number and email is verified. A vague answer is the answer.",
  "Call a few of the sample mobile numbers yourself: does the right person pick up?",
  "For US mobiles, ask whether they are checked against the National Do Not Call Registry.",
  "Ask for a sample built to your criteria, not a generic demo file.",
  "Run the sample emails through your own verifier before you pay.",
  "Spot-check 5 names on LinkedIn: is it the right person, still in that role?",
  "Check you get one row per person with name, title, company, direct mobile and work email, ready for your CRM.",
  "Be wary of very cheap bulk lists. A burned sending domain costs far more than the list saved.",
];

export default function BuyB2BLeadList() {
  useSeo({
    title: "Buy a Custom B2B Lead List | Verified Direct Mobiles From ₹24 a Lead",
    description:
      "Buy a B2B lead list built around human-verified direct mobile numbers of decision-makers, with work emails. Wrong mobiles replaced free, US mobiles DNC-checked. 10 free leads.",
    path: "/buy-b2b-lead-list",
    // FAQPage schema is rendered inline below; passing faqs here too would
    // add a second FAQPage block, which Google reports as a duplicate.
  });

  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      {/* Hero + direct answer */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase">Custom B2B lead lists</p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          Buy a B2B lead list
          <br />
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
            built for your market.
          </span>
        </h1>
        <p className="mt-6 text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
          Have you bought a list before that looked fine in the sample and fell apart on the first day of calling?
        </p>
        <p className="mt-4 text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
          You can buy a custom B2B lead list from VitalHawks at ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. You tell us the industry, company size, location and job titles; we build the list from scratch around each decision-maker's direct mobile number and human-verify every mobile and work email. Every list carries a 100% accuracy guarantee: wrong mobile numbers are replaced free on paid plans, and US mobiles are checked against the National Do Not Call Registry.
          Before you pay anything, we build 10 verified leads to your criteria
          for free so you can judge the data yourself.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/SampleList" className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition">
            Get 10 free verified leads
          </Link>
          <Link to="/Pricing" className="px-6 py-3 rounded-lg border border-white/15 text-gray-200 text-sm font-medium hover:bg-white/5 transition">
            See pricing
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">How buying a list from us works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">1. Send your criteria</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Industry, company size, country or city, and the job titles you
                sell to. A few lines is enough.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">2. Check 10 free leads</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                We build 10 verified leads to that brief. Run them through your
                own verifier and look the people up. No payment, no card.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">3. Get the full list</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                If the sample holds up, we build the full list from ₹24 a lead,
                with up to 2,000 fresh contacts delivered a day, ready to import into your CRM or sending tool.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">Three ways to buy a B2B lead list</h2>
          <p className="text-gray-400 max-w-3xl mb-8 leading-relaxed">
            Most buyers choose between a self-serve data platform, a freelancer
            gig, or a done-for-you list. Here is how they differ.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-sm text-left">
              <thead className="bg-white/5 text-gray-300">
                <tr>
                  <th className="px-4 py-3 font-medium"></th>
                  <th className="px-4 py-3 font-medium">Data platform</th>
                  <th className="px-4 py-3 font-medium">Freelancer gig</th>
                  <th className="px-4 py-3 font-medium text-purple-300">VitalHawks</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-t border-white/10">
                    <td className="px-4 py-3 text-gray-300 font-medium">{r.label}</td>
                    <td className="px-4 py-3 text-gray-400">{r.platform}</td>
                    <td className="px-4 py-3 text-gray-400">{r.gig}</td>
                    <td className="px-4 py-3 text-gray-200">{r.vh}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-500 text-sm mt-4">
            Comparing specific tools? See our{" "}
            <Link to="/apollo-alternative" className="text-purple-300 underline">Apollo</Link>,{" "}
            <Link to="/zoominfo-alternative" className="text-purple-300 underline">ZoomInfo</Link>{" "}
            and{" "}
            <Link to="/uplead-alternative" className="text-purple-300 underline">UpLead</Link>{" "}
            comparisons, or{" "}
            <Link to="/done-for-you-lead-lists" className="text-purple-300 underline">how done-for-you lists work</Link>.
          </p>
        </div>
      </section>

      {/* Cost */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6">What a verified lead costs, and why</h2>
          <div className="max-w-3xl space-y-4 text-gray-400 leading-relaxed">
            <p>
              Lead list prices run from a few cents a row for bulk, unverified
              records to a few dollars per contact. The cheap end looks good
              until the bounces start: every bad email hurts your sender
              reputation, and a burned domain can take weeks to recover.
            </p>
            <p>
              At VitalHawks you pay ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, down to ₹24 a lead on bigger packs.
              That price covers building the list to your criteria and
              human-verifying each direct mobile number and work email before it reaches you. If a mobile number turns out to be wrong, we replace it free. No seats,
              no credits, no annual contract.
            </p>
          </div>
        </div>
      </section>

      {/* Checklist */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6">What to check before you buy any lead list</h2>
          <ul className="max-w-3xl space-y-3 text-gray-400 leading-relaxed">
            {checks.map((c) => (
              <li key={c} className="flex gap-3">
                <span className="text-purple-400 shrink-0">→</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ: answers always in the HTML */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Common questions</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-xl border border-white/10 bg-white/5">
                <summary className="cursor-pointer list-none flex items-center justify-between px-5 py-4">
                  <span className="font-medium">{f.q}</span>
                  <span className="text-purple-400 text-xl shrink-0 ml-4 group-open:rotate-45 transition">+</span>
                </summary>
                <p className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#0b0b12] to-[#0a0a10] p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(120,80,255,0.12),transparent_60%)]"></div>
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl font-light text-gray-200 leading-tight">Would it be a bad idea to see the data before you buy it?</h2>
            <p className="mt-2 text-gray-400 text-base leading-relaxed">
              Tell us who you sell to. We build 10 verified leads to that brief for free, mobiles included, and you judge them for yourself.
            </p>
          </div>
          <div className="relative z-10 mt-2 md:mt-0 shrink-0">
            <Link to="/SampleList" className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition">
              Get 10 free verified leads
            </Link>
          </div>
        </div>
      </section>
      <RelatedGuides
        links={[
          { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
          { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
          { name: "Fiverr lead list vs data provider", path: "/fiverr-lead-list-vs-data-provider" },
          { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
          { name: "UK B2B lead lists", path: "/b2b-data-uk" },
          { name: "UAE B2B lead lists", path: "/b2b-data-uae" },
          { name: "Verified email accuracy", path: "/verified-email-accuracy" },
        ]}
      />
    </div>
  );
}
