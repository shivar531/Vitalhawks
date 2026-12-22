import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "Is buying an ecommerce email list a bad idea?",
    a: "Buying a bulk, unverified ecommerce file usually is: you don't know how old it is, many rows are generic inboxes like info@ or support@, and a high bounce rate can hurt your sending domain. A custom list built to your criteria and human-verified is different, but you should still test it. Ask any seller for a free sample, run the emails through your own verifier, dial a few mobiles and spot-check the people on LinkedIn before you buy.",
  },
  {
    q: "How much does an ecommerce contact list cost?",
    a: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. It is a one-off purchase: no seats, no subscription, and you keep the file.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. Tell us the kind of online brands and the roles you want to reach and we build 10 verified leads to that exact brief for free. Dial the mobiles, check the emails with your own verifier and on LinkedIn, then decide.",
  },
  {
    q: "Who should I target at an ecommerce or D2C brand?",
    a: "It depends on brand size. At small D2C brands the founder or co-founder usually makes the buying decision, so a direct mobile to the founder is the shortest path. At larger online retailers, go to the head of ecommerce, growth or performance marketing, marketplace, operations and fulfilment, or the CMO, depending on what you sell.",
  },
  {
    q: "Can you filter by store platform, category and country?",
    a: "Yes. Every list is custom-built around your ICP: product category (fashion, beauty, food and beverage, home, electronics and more), the platform the store runs on where it can be seen (for example Shopify, WooCommerce, Magento or BigCommerce), marketplace sellers versus own-site brands, company size and country (US, UK or UAE).",
  },
  {
    q: "Do you provide direct mobile numbers?",
    a: "Yes. Direct mobile numbers plus verified work emails on every contact. Ecommerce founders and heads of growth get flooded with agency and app pitches by email; a direct line is often the only way to get a real conversation.",
  },
  {
    q: "How accurate is the data?",
    a: "We give a 100% accuracy guarantee: every wrong number is replaced free within 48 hours. Every contact is researched and human-verified, not exported from a stale database. The free replacement covers every direct mobile number on paid plans. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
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

const compareRows = [
  {
    label: "What you get",
    bulk: "A fixed file of every store the seller has, often with generic inboxes (info@, support@)",
    custom: "Only the brands and roles you asked for, led by the decision-maker's direct mobile",
  },
  {
    label: "Who checks it",
    bulk: "Usually nobody after export; age of the data is often unknown",
    custom: "Every mobile and work email human-verified before delivery",
  },
  {
    label: "Filters",
    bulk: "Broad category and country",
    custom: "Category, store platform, own-site vs marketplace, size, country and exact roles",
  },
  {
    label: "Price model",
    bulk: "Low flat price for a big file",
    custom: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts",
  },
  {
    label: "Wrong numbers",
    bulk: "Your problem",
    custom: "Wrong mobiles replaced free on paid plans",
  },
  {
    label: "Try before you buy",
    bulk: "Rarely more than a preview",
    custom: "10 verified leads built to your brief, free",
  },
];

const related = [
  { to: "/cmo-database", label: "CMO database" },
  { to: "/logistics-database", label: "Logistics database" },
  { to: "/ceo-database", label: "CEO database" },
  { to: "/buy-b2b-lead-list", label: "Buy a B2B lead list" },
  { to: "/b2b-lead-list-pricing", label: "B2B lead list pricing" },
  { to: "/Pricing", label: "Pricing" },
];

export default function EcommerceDatabase() {
  useSeo({
    title: "Ecommerce & D2C Brands Database | Direct Mobiles of Founders",
    description:
      "Direct mobile numbers of founders and heads of ecommerce and growth at US, UK and UAE online and D2C brands, human-verified with work emails. 10 free leads, then from ₹24 a lead.",
    path: "/ecommerce-database",
  });

  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase">
          Ecommerce &amp; D2C Brand Contacts
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          Ecommerce &amp; D2C brands database for US, UK &amp; UAE,
          <br />
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
            built to your ICP.
          </span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          Are you reaching the person who runs the store, or the support inbox? Direct mobile numbers and verified work emails of founders, heads of
          ecommerce, growth and operations at online stores and D2C brands,
          filtered by category, store platform, size and country. Human-verified, not pulled from a bulk file.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-purple-400/30 bg-purple-500/10 p-5 text-left">
          <p className="text-sm font-semibold text-purple-300 mb-1">Short answer</p>
          <p className="text-gray-300 text-sm leading-relaxed">
            VitalHawks builds custom lists of ecommerce and D2C decision-makers
            (founders, heads of ecommerce, growth, marketplace and fulfilment,
            and CMOs), led by their direct mobile numbers, for sales teams
            selling into the US, UK and UAE. Every mobile number and work email
            is human-verified, with a 100% accuracy guarantee: every wrong
            number is replaced free on paid plans, and US mobiles are checked
            against the National Do Not Call Registry. It costs ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, and you can get 10 verified
            leads built to your brief for free first.
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/SampleList"
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition"
          >
            Get 10 free verified leads
          </Link>
          <Link
            to="/Pricing"
            className="px-6 py-3 rounded-lg border border-white/20 text-sm font-medium text-gray-200 hover:bg-white/5 transition"
          >
            See pricing
          </Link>
        </div>
      </section>

      {/* Who to target */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Who to reach at an online brand
          </h2>
          <p className="text-gray-400 max-w-2xl mb-10">
            It sounds like the right person changes with the size of the brand. Pick the buyer first, then build the list around them.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">Small D2C brands</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                The founder or co-founder decides on almost everything, from
                apps and agencies to packaging and logistics. Their direct
                mobile is the shortest route to a yes or no.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">Growing online stores</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Heads of ecommerce, growth and performance marketing own the
                tools, channels and budgets. Operations and fulfilment heads
                own shipping, warehousing and returns.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">Larger retailers</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                CMOs, digital and marketplace heads, and supply chain leaders,
                often split by region. Titles vary a lot, so each contact is
                matched to the role you actually sell to.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">How you can filter the list</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-purple-300">Roles</h3>
              <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
                <li>→ Founders, co-founders and owners</li>
                <li>→ Heads of ecommerce and digital</li>
                <li>→ Growth and performance marketing heads, CMOs</li>
                <li>→ Marketplace and Amazon channel heads</li>
                <li>→ Operations, fulfilment and supply chain heads</li>
                <li>→ Customer experience and retention heads</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-purple-300">Brands</h3>
              <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
                <li>→ Category: fashion, beauty, food and beverage, home, electronics, pets, health and more</li>
                <li>→ Store platform where visible: Shopify, WooCommerce, Magento, BigCommerce</li>
                <li>→ Own-site D2C brands or marketplace sellers</li>
                <li>→ Company size and team size</li>
                <li>→ Country: US, UK or UAE</li>
              </ul>
              <p className="mt-4 text-gray-500 text-xs leading-relaxed">
                Selling to their marketing teams? See the{" "}
                <Link to="/cmo-database" className="text-purple-300 underline">
                  CMO database
                </Link>
                . Selling shipping or warehousing? See the{" "}
                <Link to="/logistics-database" className="text-purple-300 underline">
                  logistics database
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bulk vs custom */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Bulk ecommerce email list vs a custom list
          </h2>
          <p className="text-gray-400 max-w-2xl mb-8">
            Cheap bulk files of online stores are easy to find. Here is what
            changes when the list is built to your brief instead.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-gray-300">
                <tr>
                  <th className="px-4 py-3 font-medium"></th>
                  <th className="px-4 py-3 font-medium">Bulk ecommerce list</th>
                  <th className="px-4 py-3 font-medium text-purple-300">VitalHawks custom list</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.label} className="border-t border-white/10 align-top">
                    <td className="px-4 py-3 font-medium text-gray-200">{r.label}</td>
                    <td className="px-4 py-3 text-gray-400">{r.bulk}</td>
                    <td className="px-4 py-3 text-gray-300">{r.custom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-gray-400 text-sm max-w-3xl leading-relaxed">
            Whichever seller you pick, test before you pay: ask for a free
            sample built to your own criteria, run the emails through your own
            verifier, dial a few of the mobiles and check the people on
            LinkedIn. If a seller won't give you a sample, that tells you
            something too.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Common questions</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-white/10 bg-white/5"
              >
                <summary className="w-full flex items-center justify-between text-left px-5 py-4 cursor-pointer list-none">
                  <span className="font-medium">{f.q}</span>
                  <span className="text-purple-400 text-xl shrink-0 ml-4 group-open:rotate-45 transition">
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          />
        </div>
      </section>

      {/* Related lists */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
            Related lists
          </h2>
          <div className="flex flex-wrap gap-3">
            {related.map((r) => (
              <Link
                key={r.to}
                to={r.to}
                className="px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-sm text-gray-300 hover:text-white hover:border-purple-400/50 transition"
              >
                {r.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#0b0b12] to-[#0a0a10] p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(120,80,255,0.12),transparent_60%)]"></div>
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl font-light text-gray-200 leading-tight">
              Would it be a bad idea to see 10 ecommerce founders from your own target first?
            </h2>
            <p className="mt-2 text-gray-400 text-base leading-relaxed">
              Tell us your target. We build 10 verified leads to it for free, so your team can call them and judge the data before you pay anything.
            </p>
          </div>
          <div className="relative z-10 mt-2 md:mt-0 shrink-0">
            <Link
              to="/SampleList"
              className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition"
            >
              Get 10 free verified leads
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
