import React from "react";
import SixLayerTag from "./SixLayerTag";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

// Answer-first pricing explainer for "how much does a B2B lead list cost" /
// "B2B email list pricing". FAQ answers are always in the HTML and the
// FAQPage JSON-LD is rendered inline so it is in the prerendered page.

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
    q: "How much does a B2B lead list cost?",
    a: "It depends on the pricing model. Bulk lists and freelancer gigs can cost a few cents per contact, data platforms charge per seat or per credit (often on an annual contract), and custom verified lists cost more per contact but come ready to send. At VitalHawks a custom list costs ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, down to ₹24 a lead on 10,000 India leads.",
  },
  {
    q: "Why is a verified lead more expensive than a bulk list contact?",
    a: "Because someone has checked it. A bulk contact is usually a row copied from a database or scraped source; a verified lead has had its direct mobile number and work email checked before it reaches you. You pay more per row, but fewer rows bounce, so the cost per usable contact can end up lower.",
  },
  {
    q: "Is a per-lead price better than a data platform subscription?",
    a: "It is better when you need one list for one market and do not want to pay for seats or an annual contract. A subscription can make more sense when several reps search for new contacts every day. Work out what each option costs per contact you will actually send to.",
  },
  {
    q: "What hidden costs should I check before buying a lead list?",
    a: "Seat fees, minimum contract length, credits that expire, extra charges for exports or mobile numbers, and the cost of bounces: re-verifying the list yourself and the damage a high bounce rate does to your sending domain.",
  },
  {
    q: "What does VitalHawks charge?",
    a: "India contacts: ₹29 per lead for 1,000 leads, ₹26 for 5,000 and ₹24 for 10,000. International contacts (US, UK, UAE, Saudi and anywhere outside India): ₹36 per lead (about $0.40), ₹34 (about $0.38) for 5,000 and ₹32 (about $0.36) for 10,000. Each list is built to your criteria (industry, company size, country, job titles), every direct mobile number and work email is verified by our team, and it comes with a 100% accuracy guarantee: every wrong number replaced free. No seats and no annual contract.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. We build 10 verified leads to your criteria for free. Run them through your own email verifier and check a few on LinkedIn, then decide.",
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

const models = [
  {
    model: "Custom verified list (VitalHawks)",
    pay: "₹29 per lead (India) or ₹36, about $0.40 (international); from ₹24 on bigger packs",
    verify: "Every direct mobile and work email verified by our team before delivery",
    own: "The file, no seats or contract",
    fits: "One market done well, ready to send",
  },
  {
    model: "Per-seat data platform",
    pay: "A licence per user, often billed yearly",
    verify: "You re-check what you export",
    own: "Access while you subscribe",
    fits: "Several reps prospecting every day",
  },
  {
    model: "Credit-based tool",
    pay: "Credits per email or phone reveal",
    verify: "You, or the tool's automated check",
    own: "What you export",
    fits: "Occasional searches by one person",
  },
  {
    model: "Bulk list download",
    pay: "One price for thousands of rows",
    verify: "Usually nobody; you must verify",
    own: "The file",
    fits: "Cheap tests, with full re-verification",
  },
  {
    model: "Freelancer gig",
    pay: "Fixed price per batch of contacts",
    verify: "Depends on the seller",
    own: "The file",
    fits: "Small one-off lists",
  },
];

const packs = [
  {
    pack: "1,000 leads",
    india: "₹29 a lead (₹29,000)",
    intl: "₹36 a lead (about $0.40)",
  },
  {
    pack: "5,000 leads",
    india: "₹26 a lead (₹1,30,000, save ₹15,000)",
    intl: "₹34 a lead (about $0.38)",
  },
  {
    pack: "10,000 leads",
    india: "₹24 a lead (₹2,40,000, save ₹50,000)",
    intl: "₹32 a lead (about $0.36)",
  },
];

const hiddenCosts = [
  "Seat fees for every rep who needs access",
  "Annual or minimum contract length",
  "Credits that expire or run out mid-month",
  "Extra charges for exports, mobile numbers or add-ons",
  "Time spent cleaning, deduping and re-verifying the list",
  "Bounces that hurt your sending domain's reputation",
];

export default function B2BLeadListPricing() {
  useSeo({
    title: "B2B Lead List Pricing: What a Verified Direct Mobile Costs | VitalHawks",
    description:
      "How much does a B2B lead list cost? Seat, credit, bulk and custom pricing compared. VitalHawks: from ₹24 a lead with a verified direct mobile and work email. 10 free.",
    path: "/b2b-lead-list-pricing",
  });

  return (
    <div className="relative bg-page text-ink overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero + short answer */}
      <section className="on-plum hero-band relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-12">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 text-center">
          B2B lead list pricing
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold leading-tight text-center">
          How much does a B2B lead list cost?
        </h1>
        <p className="mt-6 text-soft max-w-3xl mx-auto text-lg leading-relaxed text-center">
          Is the price per lead the number that matters, or the price per lead that actually connects?
        </p>

        <div className="mt-8 rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <p className="text-sm text-accent mb-3">
            Short answer
          </p>
          <p className="text-lg text-ink leading-relaxed">
            A B2B lead list can cost anything from a few cents per contact for a
            bulk download to several dollars per contact once you add seats,
            credits and clean-up. What matters is the cost per contact you can
            actually send to. At VitalHawks, a custom list built to your criteria
            costs <strong>₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts</strong> such as the US, UK or UAE, down to ₹24 a lead on bigger packs. Each lead is built around the decision-maker's direct mobile number, with their work email alongside, all verified by our team, with a 100% accuracy guarantee: every wrong number replaced free. Up to 2,000 fresh contacts are delivered a day, and US mobiles are checked against the National Do Not Call Registry.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link
              to="/SampleList"
              className="inline-block text-center px-6 py-3 rounded-full bg-call hover:bg-call-deep font-medium"
            >
              Get 10 free verified leads
            </Link>
            <Link
              to="/Pricing"
              className="inline-block text-center px-6 py-3 rounded-full border border-line text-ink"
            >
              See full pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing models table */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-3">
          The five ways B2B lead lists are priced
        </h2>
        <p className="text-soft mb-8 max-w-3xl">
          Most price comparisons mix up ad cost-per-lead with list prices. These
          are the models you will meet when you buy contact data for outbound.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface text-soft">
              <tr>
                <th className="p-4">Pricing model</th>
                <th className="p-4">What you pay for</th>
                <th className="p-4">Who verifies</th>
                <th className="p-4">What you own</th>
                <th className="p-4">Fits when</th>
              </tr>
            </thead>
            <tbody>
              {models.map((m) => (
                <tr key={m.model} className="border-t border-line text-soft">
                  <td className="p-4 font-medium text-ink">{m.model}</td>
                  <td className="p-4">{m.pay}</td>
                  <td className="p-4">{m.verify}</td>
                  <td className="p-4">{m.own}</td>
                  <td className="p-4">{m.fits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Cost per usable contact */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
          Work out the real cost with your own numbers
        </h2>
        <p className="text-soft leading-relaxed mb-4">
          The sticker price per contact is only half the story. Use this simple
          sum for any list you are considering:
        </p>
        <div className="rounded-2xl bg-surface border border-line p-6 font-mono text-sm text-accent mb-4">
          Real cost per usable contact = (list price + seats + your clean-up
          time) ÷ contacts that do not bounce
        </div>
        <p className="text-soft leading-relaxed">
          Then carry it one step further. If you know your own reply and
          meeting rates, divide again to get your cost per meeting. A cheap list
          with many dead emails can cost more per meeting than a verified one,
          and the bounces also hurt the domain you send from. The easiest way to
          get real numbers is to test a small sample from each vendor against
          your own verifier.
        </p>
      </section>

      {/* Hidden costs */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
          Hidden costs to check before you buy
        </h2>
        <ul className="space-y-3">
          {hiddenCosts.map((c) => (
            <li key={c} className="flex gap-3 text-soft">
              <span className="text-accent">•</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
        <p className="text-soft mt-6">
          Comparing against a specific tool? See our{" "}
          <Link to="/apollo-alternative" className="text-accent underline">
            Apollo
          </Link>
          ,{" "}
          <Link to="/zoominfo-alternative" className="text-accent underline">
            ZoomInfo
          </Link>{" "}
          and{" "}
          <Link to="/lusha-alternative" className="text-accent underline">
            Lusha
          </Link>{" "}
          alternative pages, or read how a{" "}
          <Link to="/done-for-you-lead-lists" className="text-accent underline">
            done-for-you lead list
          </Link>{" "}
          works.
        </p>
      </section>

      {/* VitalHawks pack ladder */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
          VitalHawks prices per lead, by pack size
        </h2>
        <p className="text-soft leading-relaxed mb-6">
          Every lead is a direct mobile number plus a verified work email. You
          pay one price per lead, set by where the contacts are and how many you
          order. Running campaigns for several clients? See{" "}
          <Link to="/lead-lists-for-agencies" className="text-accent underline underline-offset-4">how lead lists for agencies work</Link>.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface text-soft">
              <tr>
                <th className="p-4">Pack</th>
                <th className="p-4">India contacts</th>
                <th className="p-4">International contacts</th>
              </tr>
            </thead>
            <tbody>
              {packs.map((p) => (
                <tr key={p.pack} className="border-t border-line text-soft">
                  <td className="p-4 font-medium text-ink">{p.pack}</td>
                  <td className="p-4">{p.india}</td>
                  <td className="p-4">{p.intl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-soft text-sm mt-4">
          International means the US, UK, UAE,{" "}
          <Link to="/b2b-data-saudi-arabia" className="text-accent underline underline-offset-4">Saudi Arabia</Link>{" "}
          and anywhere outside India. Dollar figures use ₹90 = $1.
        </p>
      </section>

      {/* What the price covers */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
          What the per-lead price covers at VitalHawks
        </h2>
        <ul className="space-y-3 text-soft">
          <li>• A list built from scratch to your industry, company size, country and job titles</li>
          <li>• Buyers in India, the US, UK or UAE</li>
          <li>• Every direct mobile and work email verified by our team before delivery, with a 100% accuracy guarantee: every wrong number replaced free</li>
          <li>• No seats, no credits, no annual contract; you keep the file</li>
          <li>• Up to 2,000 fresh contacts delivered a day, researched for your order, not pulled from an old database</li>
          <li>• 10 free verified leads first so you can judge the data</li>
        </ul>
      </section>

      {/* FAQ - answers always in the HTML */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
          B2B lead list pricing: FAQ
        </h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-xl border border-line bg-surface p-5"
            >
              <summary className="cursor-pointer font-medium text-ink list-none">
                {f.q}
              </summary>
              <p className="mt-3 text-soft leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24 text-center">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
          Would it be a bad idea to test the data before you pay anything?
        </h2>
        <p className="text-soft mb-8 max-w-2xl mx-auto">
          Tell us who you sell to. We build 10 verified leads to your criteria
          for free. Check them with your own verifier and decide for yourself.
        </p>
        <Link
          to="/SampleList"
          className="inline-block px-8 py-4 rounded-full bg-call hover:bg-call-deep font-medium"
        >
          Get 10 free verified leads
        </Link>
      </section>
      <RelatedGuides
        links={[
          { name: "Buy a custom B2B lead list", path: "/buy-b2b-lead-list" },
          { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
          { name: "Pricing", path: "/Pricing" },
          { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
          { name: "UK B2B lead lists", path: "/b2b-data-uk" },
          { name: "UAE B2B lead lists", path: "/b2b-data-uae" },
          { name: "Verified email accuracy", path: "/verified-email-accuracy" },
        ]}
      />
    </div>
  );
}
