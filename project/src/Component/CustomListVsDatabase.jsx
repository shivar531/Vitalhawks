import React from "react";
import SixLayerTag from "./SixLayerTag";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

// Route: /custom-lead-list-vs-database
// Query targets: "custom lead list vs database", "B2B data subscription vs buying a list",
// "do I need ZoomInfo or a lead list", "one-time B2B lead list".
// Facts used only from the confirmed offer: custom lists built to criteria, work emails
// verified by our team, 100% accuracy guarantee (every wrong number replaced free), ₹29 per lead India /
// ₹36 (about $0.40) international (updated 22 Dec 2026), 10 free verified leads first. No mobile, delivery-time or compliance claims.

const TITLE =
  "Custom Lead List vs B2B Database: Which Fits? | VitalHawks";
const DESCRIPTION =
  "Database subscription or a custom list built around verified direct mobile numbers? Pricing, seats, who checks the numbers and what you own. Custom lists from ₹24 a lead.";

const faqs = [
  {
    q: "Do your lists include direct mobile numbers?",
    a: "Yes. VitalHawks is a mobile-number focused company: every lead is built around the decision-maker's direct mobile number, verified by our team, with their work email alongside.",
  },
  {
    q: "What happens if a mobile number is wrong?",
    a: "On paid plans, any direct mobile number that turns out to be wrong is replaced free. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
  },
  {
    q: "What is the difference between a custom lead list and a B2B database?",
    a: "A B2B database (such as ZoomInfo, Apollo, Lusha or Cognism) is software you subscribe to: your team searches it, exports contacts and checks them. A custom lead list is built for you to your exact criteria - industry, company size, country, job titles - and handed over as a finished file. With VitalHawks every work email on that file is verified by our team before delivery.",
  },
  {
    q: "When is a database subscription the better choice?",
    a: "When several reps prospect every day across many markets, need to look up new accounts on the fly, and someone has time to search, export and re-verify. If that describes your team, a subscription usually earns its seat cost.",
  },
  {
    q: "When is a custom lead list the better choice?",
    a: "When you are a small team or a founder, you sell into one or a few clear markets, you do not want to pay for seats or an annual contract, and you would rather receive a checked list than build one. It also suits testing a new market before committing to a platform.",
  },
  {
    q: "How much does a custom lead list cost at VitalHawks?",
    a: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, down to ₹24 a lead on bigger packs. There are no seats, credits or annual licence, and you keep the file.",
  },
  {
    q: "Can I test a custom list before paying?",
    a: "Yes. VitalHawks builds 10 verified leads to your criteria for free. Run them through your own email verifier, check a few on LinkedIn, and decide for yourself.",
  },
  {
    q: "Can I use both a database and a custom list?",
    a: "Yes. Some teams keep a database for day-to-day lookups and buy a custom list when they open a new market or need a clean, verified batch for a campaign. Compare the cost per usable contact, not just the sticker price.",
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
    label: "How you pay",
    db: "Per seat or per credit, usually on an annual contract",
    list: "Per verified lead - ₹29 (India) or ₹36, about $0.40 (international)",
  },
  {
    label: "Who builds the list",
    db: "Your team searches, filters and exports",
    list: "Built for you to your industry, size, country and titles",
  },
  {
    label: "Who checks the mobiles and emails",
    db: "Your team, usually with a separate verifier",
    list: "Every direct mobile and work email verified by our team before delivery",
  },
  {
    label: "Accuracy you can test",
    db: "Varies by market and record; you find out after export",
    list: "100% accuracy guarantee, every wrong number replaced free; test 10 free leads first",
  },
  {
    label: "What you own",
    db: "Access while you subscribe; export limits apply",
    list: "The file is yours to keep",
  },
  {
    label: "Best for",
    db: "Larger teams prospecting many markets every day",
    list: "Small teams, founders, agencies and new-market tests",
  },
];

const fitDb = [
  "Three or more reps prospect every day",
  "You sell into many industries or countries at once",
  "Reps need to look up new accounts on the spot",
  "Someone owns exporting, cleaning and re-verifying",
];

const fitList = [
  "You are a founder or a team of one to three",
  "You sell into one clear market (for example US SaaS CFOs)",
  "You do not want seats, credits or an annual contract",
  "You want a checked list, not another dashboard",
];

const checks = [
  "Ask for a free sample built to your criteria, not a showcase list.",
  "Run the sample through your own email verifier.",
  "Spot-check five contacts on LinkedIn: right person, right title, still there?",
  "Ask how and when the mobile numbers and emails were verified.",
  "Call a few of the sample mobile numbers yourself.",
  "Work out the cost per usable contact: total cost divided by emails that pass your check.",
  "Confirm what you keep if you stop paying.",
];

export default function CustomListVsDatabase() {
  useSeo({
    title: TITLE,
    description: DESCRIPTION,
    path: "/custom-lead-list-vs-database",
  });

  return (
    <div className="relative bg-page text-ink overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero + short answer */}
      <section className="on-plum hero-band relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-12">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 text-center">
          Buying guide
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold leading-tight text-center">
          Custom lead list or B2B database subscription:{" "}
          <span className="">
            which one fits your team?
          </span>
        </h1>
        <p className="mt-6 text-soft max-w-3xl mx-auto text-lg leading-relaxed text-center">
          Are you paying for database seats your team barely uses, just to build one list a quarter?
        </p>

        <div className="mt-10 rounded-2xl border border-line bg-tint p-6 sm:p-8">
          <p className="text-sm text-accent mb-3">
            Short answer
          </p>
          <p className="text-ink text-lg leading-relaxed">
            Pick a database subscription (ZoomInfo, Apollo, Lusha, Cognism) if
            several reps prospect many markets every day and someone has time to
            search, export and re-verify. Pick a custom lead list if you are a
            small team selling into one clear market and want a finished,
            checked file without seats or an annual contract.
          </p>
          <p className="text-soft mt-4 leading-relaxed">
            VitalHawks builds custom B2B lead lists around the direct mobile numbers of decision-makers, for teams selling into India, the US, UK and UAE. Every mobile number and work email is verified by our team, every list carries a 100% accuracy guarantee with wrong mobiles replaced free on paid plans, US mobiles are checked against the National Do Not Call Registry, and the price is
            ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. You can get 10 verified leads built to your
            criteria for free and judge them yourself.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/SampleList"
              className="px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
            >
              Get 10 free verified leads
            </Link>
            <Link
              to="/Pricing"
              className="px-6 py-3 rounded-lg border border-line text-ink text-sm font-medium hover:bg-surface transition"
            >
              See pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-3">
            Side by side: subscription vs custom list
          </h2>
          <p className="text-soft mb-8 max-w-3xl">
            The real difference is not the data source. It is who does the
            work, how you pay, and what you keep.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full text-sm text-left">
              <thead className="bg-surface text-soft">
                <tr>
                  <th className="p-4 font-medium"> </th>
                  <th className="p-4 font-medium text-accent">
                    Custom list (VitalHawks)
                  </th>
                  <th className="p-4 font-medium">Database subscription</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-t border-line">
                    <th scope="row" className="p-4 font-medium text-ink">
                      {r.label}
                    </th>
                    <td className="p-4 text-ink">{r.list}</td>
                    <td className="p-4 text-soft">{r.db}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Which fits */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-8">
            Quick test: which one fits you?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-4 text-ink">
                A database subscription fits if...
              </h3>
              <ul className="text-soft text-sm space-y-2">
                {fitDb.map((t) => (
                  <li key={t} className="tick">{t}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-tint p-6">
              <h3 className="font-semibold mb-4 text-accent">
                A custom lead list fits if...
              </h3>
              <ul className="text-soft text-sm space-y-2">
                {fitList.map((t) => (
                  <li key={t} className="tick">{t}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-soft mt-8 leading-relaxed max-w-3xl">
            I started VitalHawks after years around B2B contact data, watching
            good sales teams send to emails marked "verified" that still
            bounced. A burned domain costs far more than a clean list. Whichever
            route you pick, test the data before you commit. Read more{" "}
            <Link to="/about" className="text-accent underline underline-offset-4">about VitalHawks</Link>.
          </p>
          <p className="text-soft mt-4 leading-relaxed max-w-3xl">
            Buying for clients and not for yourself? See{" "}
            <Link to="/lead-lists-for-agencies" className="text-accent underline underline-offset-4">lead lists for agencies</Link>, with one file for each client.
          </p>
        </div>
      </section>

      {/* Checklist */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
            Before you pay for either: a 6-point check
          </h2>
          <ol className="list-decimal pl-6 text-soft space-y-2">
            {checks.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>
          <p className="text-soft mt-6">
            Comparing specific tools? See{" "}
            <Link to="/zoominfo-alternative" className="text-accent underline">
              ZoomInfo alternative
            </Link>
            ,{" "}
            <Link to="/apollo-alternative" className="text-accent underline">
              Apollo alternative
            </Link>
            ,{" "}
            <Link to="/lusha-alternative" className="text-accent underline">
              Lusha alternative
            </Link>
            ,{" "}
            <Link to="/cognism-alternative" className="text-accent underline">
              Cognism alternative
            </Link>{" "}
            and{" "}
            <Link to="/done-for-you-lead-lists" className="text-accent underline">
              done-for-you lead lists
            </Link>
            .
          </p>
        </div>
      </section>

      {/* FAQ - answers always in the HTML */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-8">
            Frequently asked questions
          </h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-line bg-surface p-5"
              >
                <summary className="cursor-pointer font-medium text-ink list-none flex justify-between gap-4">
                  {f.q}
                  <span className="text-accent group-open:rotate-45 transition">+</span>
                </summary>
                <p className="mt-3 text-soft text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold">
            Not sure yet? Would it be a bad idea to test 10 leads before you decide?
          </h2>
          <p className="text-soft mt-4 max-w-2xl mx-auto">
            Tell us who you sell to. We build 10 verified leads to that brief
            for free. Check them with your own verifier, then judge for
            yourself.
          </p>
          <Link
            to="/SampleList"
            className="inline-block mt-8 px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
          >
            Get 10 free verified leads
          </Link>
        </div>
      </section>
      <RelatedGuides
        links={[
          { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
          { name: "Buy a custom B2B lead list", path: "/buy-b2b-lead-list" },
          { name: "Done-for-you lead lists", path: "/done-for-you-lead-lists" },
          { name: "What a 100% accuracy guarantee means", path: "/verified-email-accuracy" },
        ]}
      />
    </div>
  );
}
