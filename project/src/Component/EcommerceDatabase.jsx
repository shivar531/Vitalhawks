import React from "react";
import WhoDecides from "./WhoDecides";
import WhenToCall from "./WhenToCall";
import FirstMinute from "./FirstMinute";
import SixLayerTag from "./SixLayerTag";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "Is buying an ecommerce email list a bad idea?",
    a: "Buying a bulk, unverified ecommerce file usually is: you don't know how old it is, many rows are generic inboxes like info@ or support@, and a high bounce rate can hurt your sending domain. A custom list built to your criteria and verified by our team is different, but you should still test it. Ask any seller for a free sample, run the emails through your own verifier, dial a few mobiles and spot-check the people on LinkedIn before you buy.",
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
    a: "Yes. Every list is custom-built around your ICP: product category (fashion, beauty, food and beverage, home, electronics and more), the platform the store runs on where it can be seen (for example Shopify, WooCommerce, Magento or BigCommerce), marketplace sellers versus own-site brands, company size and country (India, US, UK or UAE).",
  },
  {
    q: "Do you provide direct mobile numbers?",
    a: "Yes. Direct mobile numbers plus verified work emails on every contact. Ecommerce founders and heads of growth get flooded with agency and app pitches by email; a direct line is often the only way to get a real conversation.",
  },
  {
    q: "How accurate is the data?",
    a: "We give a 100% accuracy guarantee: every wrong number is replaced free within 48 hours. Every contact is researched and verified by our team, not exported from a stale database. The free replacement covers every direct mobile number on paid plans. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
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
    custom: "Every mobile and work email verified by our team before delivery",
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
      "Direct mobile numbers of founders and heads of ecommerce and growth at Indian, US, UK and UAE online and D2C brands, verified by our team. 10 free leads, then from ₹24 a lead.",
    path: "/ecommerce-database",
  });

  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          Ecommerce &amp; D2C Brand Contacts
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          Ecommerce &amp; D2C brands database for India, US, UK &amp; UAE,
          <br />
          <span className="">
            built to your ICP.
          </span>
        </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
          Are you reaching the person who runs the store, or the support inbox? Direct mobile numbers and verified work emails of founders, heads of
          ecommerce, growth and operations at online stores and D2C brands,
          filtered by category, store platform, size and country. Verified by our team, not pulled from a bulk file.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm font-semibold text-accent mb-1">Short answer</p>
          <p className="text-soft text-sm leading-relaxed">
            VitalHawks builds custom lists of ecommerce and D2C decision-makers
            (founders, heads of ecommerce, growth, marketplace and fulfilment,
            and CMOs), led by their direct mobile numbers, for sales teams
            selling into India, the US, UK and UAE. Every mobile number and work email
            is verified by our team, with a 100% accuracy guarantee: every wrong
            number is replaced free on paid plans, and US mobiles are checked
            against the National Do Not Call Registry. It costs ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, and you can get 10 verified
            leads built to your brief for free first.
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/SampleList"
            className="px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
          >
            Get 10 free verified leads
          </Link>
          <Link
            to="/Pricing"
            className="px-6 py-3 rounded-lg border border-line text-sm font-medium text-ink hover:bg-surface transition"
          >
            See pricing
          </Link>
        </div>
      </section>

      <WhenToCall
        layout="cards"
        title={"When is an online brand in India ready to talk?"}
        intro={"Online sellers live from one sale season to the next. Call while there is still time to change something."}
        heads={["When you call", "What the brand is busy with", "What your team can ask"]}
        rows={[
          ["January to March", "Clearing old stock and looking at the year's numbers.", "“What are you still paying to store?”"],
          ["April to June", "Choosing products and suppliers for the festive season.", "“What sold out too early last season?”"],
          ["July to September", "Stock, adverts and the website all have to be ready.", "“What would happen to your site if orders doubled in an hour?”"],
          ["October to December", "Festive sales, deliveries and returns.", "“How many first-time buyers came back for a second order?”"],
        ]}
      />

      {/* Who to target */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Who to reach at an online brand
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            It sounds like the right person changes with the size of the brand. Pick the buyer first, then build the list around them.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">Small D2C brands</h3>
              <p className="text-soft text-sm leading-relaxed">
                The founder or co-founder decides on almost everything, from
                apps and agencies to packaging and logistics. Their direct
                mobile is the shortest route to a yes or no.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">Growing online stores</h3>
              <p className="text-soft text-sm leading-relaxed">
                Heads of ecommerce, growth and performance marketing own the
                tools, channels and budgets. Operations and fulfilment heads
                own shipping, warehousing and returns.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">Larger retailers</h3>
              <p className="text-soft text-sm leading-relaxed">
                CMOs, digital and marketplace heads, and supply chain leaders,
                often split by region. Titles vary a lot, so each contact is
                matched to the role you actually sell to.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">How you can filter the list</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">Roles</h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Founders, co-founders and owners</li>
                <li className="tick">Heads of ecommerce and digital</li>
                <li className="tick">Growth and performance marketing heads, CMOs</li>
                <li className="tick">Marketplace and Amazon channel heads</li>
                <li className="tick">Operations, fulfilment and supply chain heads</li>
                <li className="tick">Customer experience and retention heads</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">Brands</h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Category: fashion, beauty, food and beverage, home, electronics, pets, health and more</li>
                <li className="tick">Store platform where visible: Shopify, WooCommerce, Magento, BigCommerce</li>
                <li className="tick">Own-site D2C brands or marketplace sellers</li>
                <li className="tick">Company size and team size</li>
                <li className="tick">Country: India, US, UK or UAE</li>
              </ul>
              <p className="mt-4 text-mute text-xs leading-relaxed">
                Selling to their marketing teams? See the{" "}
                <Link to="/cmo-database" className="text-accent underline">
                  CMO database
                </Link>
                . Selling shipping or warehousing? See the{" "}
                <Link to="/logistics-database" className="text-accent underline">
                  logistics database
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <WhoDecides
        layout="bars"
        title={"Who runs the store you want to sell to?"}
        intro={"Behind a website there may be two people or two hundred. The size tells you who to call."}
        cases={[
          ["New D2C brand", "Call the founder", "The founder chooses everything, from the packaging to the payment gateway.", "/ceo-database", "See our CEO and founder database"],
          ["Growing online brand", "Call the head of growth or the ecommerce head", "They are measured on orders and on the cost of each one.", "/cmo-database", "See our CMO database"],
          ["Retail chain that also sells online", "Call the ecommerce head and the IT head", "The website has to work with the stores and the stock system.", "/cio-database", "See our CIO and IT head database"],
          ["Marketplace seller", "Call the owner or the marketplace manager", "They think in margins, ratings and returns."],
        ]}
      />

      <FirstMinute
        layout="columns"
        title={"What do you ask a D2C founder in the first minute?"}
        intro={"Online sellers know their numbers. Start with one of them."}
        questions={[
          ["“What does it cost you to win one new customer today?”", "They check this number often, so it is easy to say."],
          ["“Was it lower a year ago?”", "If it was, they have just told you the problem."],
          ["“At what cost does that first order stop making money?”", "Now you both know how much room is left."],
        ]}
      />

      {/* Bulk vs custom */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Bulk ecommerce email list vs a custom list
          </h2>
          <p className="text-soft max-w-2xl mb-8">
            Cheap bulk files of online stores are easy to find. Here is what
            changes when the list is built to your brief instead.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface text-soft">
                <tr>
                  <th className="px-4 py-3 font-medium"></th>
                  <th className="px-4 py-3 font-medium text-accent">VitalHawks custom list</th>
                  <th className="px-4 py-3 font-medium">Bulk ecommerce list</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.label} className="border-t border-line align-top">
                    <td className="px-4 py-3 font-medium text-ink">{r.label}</td>
                    <td className="px-4 py-3 text-soft">{r.custom}</td>
                    <td className="px-4 py-3 text-soft">{r.bulk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-soft text-sm max-w-3xl leading-relaxed">
            Whichever seller you pick, test before you pay: ask for a free
            sample built to your own criteria, run the emails through your own
            verifier, dial a few of the mobiles and check the people on
            LinkedIn. If a seller won't give you a sample, that tells you
            something too.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Ecommerce database: your questions answered</h2>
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
                <p className="px-5 pb-5 text-soft text-sm leading-relaxed">{f.a}</p>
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
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
            Related lists
          </h2>
          <div className="flex flex-wrap gap-3">
            {related.map((r) => (
              <Link
                key={r.to}
                to={r.to}
                className="px-4 py-2 rounded-lg border border-line bg-surface text-sm text-soft hover:text-ink hover:border-line transition"
              >
                {r.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-line on-plum bg-plum p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">Which online brand do you want to sell to first?</h2>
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
    </div>
  );
}
