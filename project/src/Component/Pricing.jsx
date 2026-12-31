


import React, { useState } from "react";
import SixLayerTag from "./SixLayerTag";
import useSeo from "../utils/useSeo";
import { FiShield, FiCheck, FiX, FiPlus, FiMinus, FiVideo, FiZap, FiDatabase, FiUpload, FiRefreshCw, FiPhoneOff, FiLock, FiGlobe, FiFileText, FiCreditCard, FiTrendingUp, FiTarget, FiUsers } from "react-icons/fi";
import Plan from "./Plan";
import { Link } from "react-router-dom";
import Popupform from "./Popupform";
import RelatedGuides from "./RelatedGuides";
import CurrencyToggle from "./CurrencyToggle";
import { PACKS, PRICE_INR, formatPrice, useCurrency } from "../utils/pricing";
export default function Pricing() {
  useSeo({
    title: "Pricing: ₹29 per Lead with Mobile + Email | VitalHawks",
    description:
      "₹29 per lead for India contacts, down to ₹24 on 10,000 leads; ₹36 for international contacts. Each lead has a direct mobile and work email. Try 10 free leads.",
    path: "/Pricing",
  });

  const [currency, setCurrency] = useCurrency();
  const india = formatPrice(currency, PRICE_INR.india);
  const intl = formatPrice(currency, PRICE_INR.international);
  const top = PACKS[PACKS.length - 1];
  const indiaLow = formatPrice(currency, top.inr.india);
  const intlLow = formatPrice(currency, top.inr.international);
  const topLeads = top.leads.toLocaleString("en-US");

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const faqs = [
    {
      q: "What is your accuracy guarantee?",
      a: "100% accuracy guarantee: every number on your list is verified by our team before delivery, and if any number turns out to be wrong, we replace it free — no questions asked. You only pay for numbers that work."
    },
    {
      q: "How do I claim a replacement?",
      a: "Simply flag the wrong numbers and send them back. We verify and replace them within 48 hours."
    },
    {
      q: "Can I test before paying?",
      a: "Yes. Ask for 10 free verified leads built to your target roles, industry and country. Check the mobile numbers and emails yourself, then decide whether to order."
    },
    {
      q: "What's included in every lead?",
      a: "Verified mobile number, work email, LinkedIn profile, job title, company name, company size, revenue range and tech stack — delivered as an Excel and CSV file ready to import into your CRM."
    },
    {
      q: "How long does delivery take?",
      a: "We deliver up to 2,000 freshly researched contacts a day. A 1,000-lead pack arrives within a day, 5,000 leads in about 3 days and 10,000 leads in about 5 days. Every contact is researched for your order, not pulled from an old database."
    },
    {
      q: "Can I filter by role, industry, or location?",
      a: "Yes — you define your exact target and we build the list accordingly."
    },
    {
      q: "How much does a lead cost?",
      a: `${india} per verified lead for contacts in India and ${intl} per lead for international contacts. Bigger packs cost less per lead, down to ${indiaLow} (India) and ${intlLow} (international) on ${topLeads} leads. Every lead includes a direct mobile number and a work email. You can view prices in Indian rupees or US dollars.`
    },
    {
      q: "How do I pay?",
      a: "Start with a free sample list. Once you're happy, we send an invoice in INR or USD and payment is 100% upfront by bank transfer or card. Delivery starts as soon as payment is in, at up to 2,000 fresh contacts a day."
    },
    {
      q: "Is your data compliant?",
      a: "Yes. US mobile numbers are scrubbed against the National Do Not Call Registry, we honor CCPA opt-out and deletion requests, our practices are GDPR-aligned, and all data comes from public and business sources only."
    }
  ];

  const schemaQuestions = [
    "What is your accuracy guarantee?",
    "How much does a lead cost?",
    "Can I test before paying?",
    "What's included in every lead?",
    "Can I filter by role, industry, or location?",
  ];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs
      .filter((f) => schemaQuestions.includes(f.q))
      .map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
  };

  return (
    <>

    {/* HERO SECTION */}
    <section className="on-plum hero-band relative bg-page text-ink px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-8 overflow-hidden">

      

{/* Glow */}


<div className="max-w-4xl mx-auto text-center relative z-10">

  {/* Badge */}

  <div><SixLayerTag /></div>
        <div className="mb-6 text-sm text-soft">

    Transparent pricing · No hidden fees

  </div>

  {/* Heading */}

  <h1 className="text-3xl sm:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight mb-6">

    What does a lead that

    <br />

    <span className="">

      actually connects cost?

    </span>

  </h1>

  {/* Description */}

  <p className="text-soft text-base sm:text-lg max-w-2xl mx-auto mb-6 lg:mb-10">

    Have you worked out what your last data tool really cost per number

    that reached the right person? Here it is {india} per verified lead for
    contacts in India and {intl} for international contacts, with a direct
    mobile number and work email included, and down to {indiaLow} a lead on{" "}
    {topLeads} leads. No

    subscriptions, no surprises. Test 10 free verified leads before you pay

    anything.

  </p>

  {/* BOOK A CALL CTA */}

  <div className="flex justify-center mb-6 lg:mb-10">

    <a

      href="https://calendly.com/shiva-vitalhawks/15min"

      target="_blank"

      rel="noopener noreferrer"

      className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl border border-line bg-tint hover:bg-tint hover:border-line transition"

    >

      <span className="w-10 h-10 flex items-center justify-center rounded-xl bg-tint border border-line shrink-0">

        <FiVideo className="text-accent" />

      </span>

      <span className="text-left">

        <span className="block text-sm text-accent">

          Not sure what you need?

        </span>

        <span className="block text-sm sm:text-base text-ink">

          Book a call and we'll size it for you

        </span>

      </span>

      <span className="text-accent group-hover:translate-x-1 transition">→</span>

    </a>

  </div>

  {/* Currency switch */}

  <div className="flex justify-center mb-6">

    <CurrencyToggle currency={currency} setCurrency={setCurrency} />

  </div>

  {/* Pricing Boxes */}

  <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-6">

    {/* Price */}

    <div className="grid grid-cols-2 divide-x divide-line rounded-2xl border border-line bg-surface text-left">

      {[
        { price: india, label: "India" },
        { price: intl, label: "International" },
      ].map((p) => (
        <div key={p.label} className="px-6 sm:px-8 py-5">
          <p className="text-xs text-soft mb-1">{p.label}</p>
          <h3 className="text-3xl sm:text-4xl font-semibold">
            {p.price}{" "}
            <span className="text-sm text-soft font-normal">per lead</span>
          </h3>
        </div>
      ))}

    </div>

    {/* Guarantee */}

    <div className="flex items-center gap-3 px-6 py-5 rounded-2xl border border-line bg-tint ">

      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-tint">

        <FiShield className="text-ok" />

      </div>

      <div className="text-left">

        <p className="text-ok font-medium">

          100% accuracy guarantee

        </p>

        <p className="text-xs text-soft">

          Every wrong number replaced free

        </p>

      </div>

    </div>

  </div>

  {/* Footer Note */}

  <p className="text-xs text-mute">

    Mobile number + email included in every lead · Prices shown in {currency === "INR" ? "Indian rupees" : "US dollars"}

  </p>

</div>

</section>

    {/* PLANS */}
    <div id="plans">
      <Plan />
    </div>

    <section className="bg-page px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14 text-ink">
  <div className="max-w-7xl mx-auto">

    {/* GUARANTEE + ENTERPRISE WRAPPER */}
    <div className="space-y-14">

      {/* GUARANTEE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:p-5 sm:p-4 sm:p-6 lg:p-8 lg:p-10 items-center">

        <div>
          <p className="text-xs text-ok mb-4">
            Guarantee
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-5xl mb-4">
            100% accuracy guarantee. Every wrong number replaced free.
          </h2>

          <p className="text-soft text-base max-w-lg">
            Every number is verified by our team before delivery. Find a wrong number? We replace it free — every single one. You only pay for numbers that work.
          </p>
        </div>

        <div className="md:text-right">
          <p className="text-6xl sm:text-[80px] md:text-[100px] leading-none">
            100%
          </p>
          <p className="text-mute text-sm mt-2">
            Accuracy guarantee
          </p>
        </div>

      </div>

      {/* Divider (subtle, tight) */}
      <div className="border-t border-line"></div>

      {/* ENTERPRISE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:p-5 sm:p-4 sm:p-6 lg:p-8 lg:p-10 items-center">

        <div>
          <p className="text-sm text-accent mb-4">
            Enterprise
          </p>

          <h3 className="text-2xl sm:text-3xl md:text-5xl mb-4">
            Need a large or recurring list?
          </h3>

          <p className="text-soft text-base mb-6">
            We handle large-scale custom data builds tailored to your needs.
          </p>

          <div className="flex flex-wrap gap-2">
            {["Large volumes", "Multi-industry", "India + international", "Recurring"].map((tag, i) => (
              <span
                key={i}
                className="text-xs px-3 py-1.5 border border-line rounded-full text-soft"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="md:text-right">
          <Link
            to="/Contact"
            className="px-8 py-3 rounded-xl bg-call hover:bg-call-deep text-white hover:opacity-90 transition inline-block"
          >
            Talk to us
          </Link>
        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-line"></div>

      {/* Two ways to start */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:p-5 sm:p-6 lg:p-8 lg:p-10">

        <Link
          to="/Plan"
          className="block rounded-2xl border border-line bg-surface p-6 lg:p-8 hover:border-line transition"
        >
          <p className="text-sm text-accent mb-3">
            Packs
          </p>
          <h3 className="text-xl sm:text-2xl mb-2 text-ink">
            See the packs and prices
          </h3>
          <p className="text-soft text-sm leading-relaxed">
            Packs of 1,000, 5,000 or 10,000 leads. The bigger the pack, the less each lead costs.
          </p>
        </Link>

        <Link
          to="/SampleList"
          className="block rounded-2xl border border-line bg-tint p-6 lg:p-8 hover:border-line transition"
        >
          <p className="text-sm text-accent mb-3">
            Free sample list
          </p>
          <h3 className="text-xl sm:text-2xl mb-2 text-ink">
            Not ready to buy? Take a sample first
          </h3>
          <p className="text-soft text-sm leading-relaxed">
            Check the mobile numbers and emails yourself before you spend
            anything.
          </p>
        </Link>

      </div>

    </div>

  </div>
</section>

    {/* ADD-ONS */}
    <section className="bg-page text-ink px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 lg:mb-12">
          <p className="text-sm text-accent mb-4">Add-ons</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4">Make your list work harder</h2>
          <p className="text-soft max-w-2xl">What's included free, and optional extras you can add to any plan.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: <FiZap />, name: "Daily delivery", price: "2,000", unit: "fresh contacts / day", desc: "Contacts are researched fresh for your order and delivered as they are ready." },
            { icon: <FiDatabase />, name: "Company data", price: "Free", unit: "included", desc: "Company size, revenue range and tech stack for every contact." },
            { icon: <FiUpload />, name: "CRM-ready file", price: "Free", unit: "included", desc: "Excel and CSV, ready to import straight into HubSpot, Salesforce, Pipedrive or Zoho." },
            { icon: <FiRefreshCw />, name: "Monthly re-verification", price: "On request", unit: "", desc: "We re-check your list every month and replace contacts who've moved on." },
          ].map((a, i) => (
            <div key={i} className="rounded-2xl border border-line bg-surface p-6">
              <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-tint text-accent mb-5">{a.icon}</div>
              <p className="text-ink font-medium mb-1">{a.name}</p>
              <p className="text-2xl text-ink">
                {a.price} <span className="text-xs text-mute">{a.unit}</span>
              </p>
              <p className="text-soft text-sm mt-3 leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* OUTSOURCED MODEL */}
    <section className="bg-page text-ink px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 lg:mb-12 text-center">
          <p className="text-sm text-accent mb-4">An outsourced model</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4">
            A data tool gives you a database.
            <br className="hidden md:block" /> We give your team its time back.
          </h2>
          <p className="text-soft max-w-3xl mx-auto">
            With a data tool, your team still does the backend work: searching,
            checking, cleaning and sorting before anyone picks up the phone.
            VitalHawks works as your outsourced research team. We do all of that,
            so the people responsible for revenue and lead generation spend their
            time on conversations, not on building lists.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: <FiTrendingUp />,
              who: "Sales reps",
              t: "Spend the day selling",
              d: "Reps start with a scored, ready-to-dial list instead of hours of searching and checking contacts.",
            },
            {
              icon: <FiTarget />,
              who: "SDR and lead-generation teams",
              t: "Dial, don't dig",
              d: "Your team works the list. Finding, verifying and formatting the contacts is our job.",
            },
            {
              icon: <FiUsers />,
              who: "Founders and sales leaders",
              t: "Nothing to manage",
              d: "No seats, credits or data clean-up to oversee. You send a brief and get a finished list.",
            },
          ].map((c) => (
            <div key={c.who} className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-tint text-accent mb-5">{c.icon}</div>
              <p className="text-xs text-mute mb-2">{c.who}</p>
              <h3 className="text-xl sm:text-2xl text-ink mb-3">{c.t}</h3>
              <p className="text-soft text-sm leading-relaxed">{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* COMPLIANCE + PAYMENT */}
    <section className="bg-page text-ink px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-5">

        <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
          <p className="text-xs text-ok mb-4">Compliance</p>
          <h3 className="text-2xl sm:text-3xl mb-6">Data you can use with confidence</h3>
          <ul className="space-y-4 text-sm text-soft">
            {[
              { icon: <FiPhoneOff />, t: "DNC-scrubbed mobiles", d: "US numbers checked against the National Do Not Call Registry." },
              { icon: <FiLock />, t: "CCPA opt-outs honored", d: "Anyone who asks to be removed is deleted from our data." },
              { icon: <FiGlobe />, t: "GDPR-aligned", d: "Practices aligned with GDPR for international contacts." },
              { icon: <FiShield />, t: "Public & business sources only", d: "No scraped personal data — ever." },
              { icon: <FiFileText />, t: "DPA on request", d: "We'll sign a Data Processing Agreement with your team." },
            ].map((c, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-ok mt-0.5">{c.icon}</span>
                <span><span className="text-ink">{c.t}</span><span className="block text-mute">{c.d}</span></span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
          <p className="text-sm text-accent mb-4">Payment</p>
          <h3 className="text-2xl sm:text-3xl mb-6">Simple, upfront billing</h3>
          <ul className="space-y-4 text-sm text-soft">
            {[
              { icon: <FiCheck />, t: "Free sample first", d: "Check the data yourself before you pay anything." },
              { icon: <FiFileText />, t: "Invoiced in INR or USD", d: "No hidden fees." },
              { icon: <FiCreditCard />, t: "Bank transfer or card", d: "100% upfront. Delivery starts as soon as payment is in." },
              { icon: <FiX />, t: "No contracts, no seats", d: "Pay per list. Come back whenever you need more." },
            ].map((c, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-accent mt-0.5">{c.icon}</span>
                <span><span className="text-ink">{c.t}</span><span className="block text-mute">{c.d}</span></span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>

    {/* FAQ */}
    <section className="bg-page text-ink px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14">
  <div className="max-w-4xl mx-auto">

    <div className="mb-6 lg:mb-10 text-center">
      <p className="text-sm text-accent mb-3">
        FAQ
      </p>
      <h2 className="text-3xl sm:text-3xl sm:text-4xl md:text-5xl lg:text-6xl ">
        Common questions
      </h2>
    </div>

    <div className="border-t border-line divide-y divide-line">

      {faqs.map((item, i) => (
        <div key={i}>
          <button
            onClick={() => setActive(active === i ? null : i)}
            className="w-full flex justify-between py-4 text-left"
          >
            <span className="text-base text-ink">{item.q}</span>
            {active === i ? <FiMinus /> : <FiPlus />}
          </button>

          <div className={`${active === i ? "max-h-40 pb-4" : "max-h-0"} overflow-hidden transition-all duration-500`}>
            <p className="text-soft text-sm">{item.a}</p>
          </div>
        </div>
      ))}

    </div>

    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />

    {/* CTA */}
    <div className="mt-10 flex flex-col md:flex-row justify-between gap-4 border border-line rounded-2xl px-4 sm:px-6 lg:px-8 py-6">

      <div>
        <h3 className="text-xl mb-2">
          Not sure what you need?
        </h3>
        <p className="text-soft text-sm">
          Would you be against a 15-minute call? Tell us who you sell to and we'll say honestly what makes sense, or whether we're the wrong fit.
        </p>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="p-5 sm:p-5 sm:p-4 sm:p-6 lg:p-8 lg:p-10">
              {/* BUTTON */}

              <a href="https://calendly.com/shiva-vitalhawks/15min" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition">Book a call</a>

              {/* MODAL */}

              <Popupform

                isOpen={open}

                onClose={() => setOpen(false)}

              />

            </div>
          </div>

    </div>

  </div>
</section>

      <RelatedGuides
        links={[
          { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
          { name: "Buy a custom B2B lead list", path: "/buy-b2b-lead-list" },
          { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
          { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
          { name: "CEO direct mobile numbers", path: "/ceo-database" },
          { name: "CFO direct mobile numbers", path: "/cfo-database" },
          { name: "Lead generation & appointment setting", path: "/lead-generation" },
        ]}
      />
    </>
  );
}
