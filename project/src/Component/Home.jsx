import React from "react";
import { Link } from "react-router-dom";
import ListPreview from "./ListPreview";
import CurrencyToggle from "./CurrencyToggle";
import { PACKS, formatPrice, useCurrency } from "../utils/pricing";

import hindustan from "./photos/hindustan-trim.webp";
import jio from "./photos/jiologo.webp";
import moneyview from "./photos/moneyviewlogo.webp";
import redington from "./photos/redingtonlogo.webp";
import anton from "./photos/anton-clean.webp";
import gallabox from "./photos/gallaboxlogo.webp";
import cordiso from "./photos/cordisologo.webp";
import pre6 from "./photos/pre6logo.webp";
import prokraya from "./photos/prokrayalogo.webp";
import cloudcache from "./photos/cloudcachelogo.webp";
import finfinity from "./photos/finfinity-trim.webp";
import dronacharya from "./photos/dronacharya-trim.webp";
import returnofidea from "./photos/returnofidea-trim.webp";
import trident from "./photos/tridentlogo.webp";
import authbridge from "./photos/authbridgelogo.webp";
import adwebtech from "./photos/adwebtechlogo.webp";

const CALL_URL = "https://calendly.com/shiva-vitalhawks/15min";

const LOGOS = [
  { name: "Hindustan Times", img: hindustan },
  { name: "Jio", img: jio, tall: true },
  { name: "Moneyview", img: moneyview },
  { name: "Anton Paar", img: anton },
  { name: "Redington", img: redington },
  { name: "Gallabox", img: gallabox },
  { name: "Cordiso", img: cordiso },
  { name: "Pre6", img: pre6 },
  { name: "Prokraya", img: prokraya },
  { name: "CloudCache Consulting", img: cloudcache, tall: true },
  { name: "Finfinity", img: finfinity },
  { name: "Dronacharya College", img: dronacharya },
  { name: "Return of Idea", img: returnofidea, tall: true },
  { name: "Trident Techlabs", img: trident, tall: true },
  { name: "AuthBridge", img: authbridge },
  { name: "AdwebTech", img: adwebtech, tall: true },
];

const STEPS = [
  {
    title: "You tell us who you sell to",
    text: "The job titles, the industry, the company size and the cities. A 15-minute call covers it.",
  },
  {
    title: "We find them and check them",
    text: "Our team researches each person fresh for your order. A human checks every number and email before you see it.",
  },
  {
    title: "Your team starts calling",
    text: "The list arrives in batches, in a file that opens straight in your CRM. On bigger orders we deliver up to 2,000 new contacts a day.",
  },
];

const DELIVERED = [
  { role: "CEOs and managing directors", n: 100000, label: "100,000+" },
  { role: "Marketing heads and CMOs", n: 80000, label: "80,000+" },
  { role: "Founders and co-founders", n: 50102, label: "50,102" },
  { role: "HR heads and CHROs", n: 50000, label: "50,000+" },
  { role: "Sales heads and VPs of sales", n: 45000, label: "45,000+" },
  { role: "CFOs and finance heads", n: 31123, label: "31,123" },
  { role: "COOs and operations heads", n: 30000, label: "30,000+" },
  { role: "CTOs and tech leaders", n: 22345, label: "22,345" },
];

const STORIES = [
  {
    title: "A B2B founder reached CFOs and CIOs in 24 hours",
    text: "He was spending his time on outreach that never got to a decision-maker. We built him a list of CFOs, CIOs and HR leads, and he had it the next day.",
    facts: [["24 hours", "to deliver the list"], ["50%", "more responses"], ["30%", "more pipeline"]],
  },
  {
    title: "A CFO list that paid for itself 8.4 times over",
    text: "The head of marketing at a financial services company needed CFOs and co-founders for one important campaign. We delivered the list within two days.",
    facts: [["48 hours", "to deliver the list"], ["8.4x", "revenue increase"]],
  },
];

const PROTECTION = [
  ["US numbers checked for Do Not Call", "We check every US mobile against the National Do Not Call Registry."],
  ["Business sources only", "We use public business information. Nothing is scraped."],
  ["Opt-outs respected", "If someone asks to be removed, we delete them. This follows CCPA."],
  ["Aligned with GDPR", "For contacts in the UK and EU. We sign a data processing agreement if you need one."],
];

const HOME_FAQS = [
  {
    q: "What does VitalHawks provide?",
    a: "Verified contact details of the decision-makers you want to reach. Each lead includes a direct mobile number and a work email, human-verified.",
  },
  {
    q: "Which markets do you cover?",
    a: "Decision-makers in India, the US, the UK and the UAE.",
  },
  {
    q: "How much does it cost?",
    a: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. Larger packs cost less per lead.",
  },
  {
    q: "How accurate is the data?",
    a: "Every list comes with a 100% accuracy guarantee: every wrong mobile number is replaced free within 48 hours on paid plans.",
  },
  {
    q: "Can I try it before paying?",
    a: "Yes. Ask for 10 free verified leads built to your target, check them yourself, then decide.",
  },
];

const HOME_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const KEY_LINKS = [
  { name: "Pricing", path: "/Pricing" },
  { name: "Get 10 free leads", path: "/SampleList" },
  { name: "B2B database provider in India", path: "/b2b-database-provider-india" },
  { name: "CXO database India", path: "/cxo-database-india" },
  { name: "Company database India", path: "/company-database-india" },
  { name: "B2B calling data", path: "/b2b-calling-data" },
  { name: "B2B mobile number lists", path: "/b2b-mobile-number-list" },
  { name: "Done-for-you lead lists", path: "/done-for-you-lead-lists" },
  { name: "Lead generation and appointment setting", path: "/lead-generation" },
  { name: "Industries we cover", path: "/Industries" },
  { name: "CFO database", path: "/cfo-database" },
  { name: "CEO database", path: "/ceo-database" },
  { name: "B2B data for the UK", path: "/b2b-data-uk" },
  { name: "B2B data for the UAE", path: "/b2b-data-uae" },
  { name: "Dun & Bradstreet alternative", path: "/dun-and-bradstreet-alternative" },
  { name: "Apollo alternative", path: "/apollo-alternative" },
  { name: "ZoomInfo alternative", path: "/zoominfo-alternative" },
  { name: "Lusha alternative", path: "/lusha-alternative" },
];

function CallLink({ children, className = "btn" }) {
  return (
    <a href={CALL_URL} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

export default function Home() {
  const [currency, setCurrency] = useCurrency();

  return (
    <main className="bg-page text-ink overflow-x-clip">
      {/* Top of the page */}
      <section className="on-plum bg-plum">
        <div className="wrap pt-32 sm:pt-36 pb-48 sm:pb-56">
          <h1 className="max-w-[23ch] text-[2.6rem] sm:text-6xl lg:text-[5rem] !leading-[1.02]">
            What if your team only had to make the call?
          </h1>
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <p className="max-w-[34em] text-lg sm:text-xl leading-relaxed text-soft">
              Tell us who you sell to. We find those decision-makers and send you
              their direct mobile numbers and work emails, each one checked by a person.
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <CallLink>Book a 15-minute call</CallLink>
              <Link to="/Pricing" className="btn-quiet">See prices</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap -mt-36 sm:-mt-40 relative" aria-label="Example list">
        <ListPreview />
      </section>

      {/* Clients */}
      <section className="wrap pt-16 sm:pt-20">
        <p className="text-soft">
          350+ sales and marketing teams have used our lists, including
        </p>
        <ul className="mt-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 items-center gap-x-8 gap-y-6">
          {LOGOS.map((l) => (
            <li key={l.name} className="flex h-14 items-center">
              {l.img ? (
                <img src={l.img} alt={l.name} loading="lazy" className={`${l.tall ? "max-h-14" : "max-h-9"} max-w-full w-auto object-contain mix-blend-multiply`} />
              ) : (
                <span className="text-lg font-semibold leading-tight text-ink">{l.name}</span>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* The problem */}
      <section className="wrap py-20 sm:py-28 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-3xl sm:text-5xl">How much of your team's week goes into finding who to call?</h2>
          <p className="mt-6 text-lg leading-relaxed text-soft max-w-[34em]">
            It sounds like you hired good salespeople, and they are spending their
            mornings on LinkedIn, copying names into a sheet and dialling numbers
            that reach reception. What would they do with those hours back?
          </p>
        </div>
        <figure className="lg:pt-2">
          <blockquote className="text-xl sm:text-2xl leading-snug font-medium">
            “Moving prospect research off our SDR team is one of the best things
            we've done. Our team of 6 to 7 SDRs used to book 60 demos. Now they book 104.”
          </blockquote>
          <figcaption className="mt-5 text-soft">Sales head, IT company</figcaption>
          <div className="mt-8 space-y-3" aria-hidden="true">
            {[["Before", 60, "bg-line"], ["After", 104, "bg-call"]].map(([k, v, c]) => (
              <div key={k} className="grid grid-cols-[4rem_1fr] items-center gap-3 text-sm">
                <span className="text-soft">{k}</span>
                <span className="flex items-center gap-3">
                  <span className={`h-7 rounded-sm ${c}`} style={{ width: `${(v / 104) * 78}%` }} />
                  <span className="font-semibold whitespace-nowrap">{v} demos</span>
                </span>
              </div>
            ))}
          </div>
        </figure>
      </section>

      {/* How it works */}
      <section className="bg-surface">
        <div className="wrap py-20 sm:py-28">
          <h2 className="text-3xl sm:text-5xl max-w-[16ch]">You describe them. We find them.</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t-2 border-ink pt-5">
                <span className="text-soft">Step {i + 1}</span>
                <h3 className="mt-3 text-xl sm:text-2xl leading-snug">{s.title}</h3>
                <p className="mt-3 text-soft leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Delivered */}
      <section className="wrap py-20 sm:py-28 grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <h2 className="text-3xl sm:text-5xl">400,000+ verified contacts in the last 12 months</h2>
          <p className="mt-6 text-lg leading-relaxed text-soft">
            Most clients ask for the person who signs, so that is where we go
            deepest. Need a role that isn't here? Ask us, and we'll tell you
            honestly whether we can find them.
          </p>
          <CallLink className="btn-quiet mt-4">Ask about a role</CallLink>
        </div>
        <ul className="space-y-5">
          {DELIVERED.map((d) => (
            <li key={d.role}>
              <div className="flex justify-between gap-4">
                <span>{d.role}</span>
                <span className="font-semibold">{d.label}</span>
              </div>
              <div className="mt-2 h-2 bg-tint rounded-sm">
                <div className="h-2 bg-accent rounded-sm" style={{ width: `${d.n / 1000}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Guarantee and prices */}
      <section className="on-plum bg-plum">
        <div className="wrap py-20 sm:py-28 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-3xl sm:text-5xl">If a number is wrong, we replace it free</h2>
            <p className="mt-6 text-lg leading-relaxed text-soft max-w-[32em]">
              That is our 100% accuracy guarantee. Tell us about any wrong mobile
              number on a paid list and you get a new one within 48 hours. You only
              pay for numbers that work.
            </p>
          </div>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="text-xl">Price per lead, mobile and email included</h3>
              <CurrencyToggle currency={currency} setCurrency={setCurrency} />
            </div>
            <table className="mt-5 w-full text-left">
              <thead className="text-sm text-soft">
                <tr>
                  <th className="py-3 font-medium">Leads</th>
                  <th className="py-3 font-medium">India</th>
                  <th className="py-3 font-medium">International</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {PACKS.map((p) => (
                  <tr key={p.name} className="border-t border-line">
                    <td className="py-4 text-soft">{p.leads.toLocaleString("en-IN")}</td>
                    <td className="py-4 text-2xl sm:text-3xl font-semibold">{formatPrice(currency, p.inr.india)}</td>
                    <td className="py-4 text-2xl sm:text-3xl font-semibold">{formatPrice(currency, p.inr.international)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Link to="/Pricing" className="btn-quiet mt-4">See what each pack includes</Link>
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="wrap py-20 sm:py-28">
        <h2 className="text-3xl sm:text-5xl max-w-[18ch]">They had a good offer and the wrong list</h2>
        <div className="mt-12 grid gap-14 md:grid-cols-2 md:gap-16">
          {STORIES.map((s) => (
            <article key={s.title} className="flex flex-col">
              <h3 className="text-2xl leading-snug">{s.title}</h3>
              <p className="mt-4 text-soft leading-relaxed">{s.text}</p>
              <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-5 border-t border-line pt-6">
                {s.facts.map(([n, l]) => (
                  <div key={l} className="flex flex-col-reverse">
                    <dt className="text-sm text-soft">{l}</dt>
                    <dd className="text-2xl font-semibold">{n}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
        <Link to="/testimonials" className="btn-quiet mt-10">Read what clients say</Link>
      </section>

      {/* Data protection */}
      <section className="bg-surface">
        <div className="wrap py-20 grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div>
            <h2 className="text-3xl sm:text-4xl">Data your legal team can say yes to</h2>
            <Link to="/Privacy" className="btn-quiet mt-4">Read our privacy policy</Link>
          </div>
          <dl className="grid gap-8 sm:grid-cols-2">
            {PROTECTION.map(([t, d]) => (
              <div key={t}>
                <dt className="font-semibold">{t}</dt>
                <dd className="mt-1.5 text-soft leading-relaxed">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Questions */}
      <section className="wrap py-20 sm:py-28 grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <h2 className="text-3xl sm:text-5xl">Questions people ask us</h2>
        <div>
          <div className="divide-y divide-line border-y border-line">
            {HOME_FAQS.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl font-normal text-mute transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-6 max-w-[38em] text-soft leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_FAQ_SCHEMA) }}
          />
          <h3 className="mt-14">Popular pages</h3>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-soft">
            {KEY_LINKS.map((l) => (
              <li key={l.path}>
                <Link to={l.path} className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-current">{l.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Close */}
      <section className="on-plum bg-plum">
        <div className="wrap py-20 sm:py-28">
          <h2 className="max-w-[17ch] text-4xl sm:text-6xl">Who would you call first if you had their number?</h2>
          <p className="mt-6 max-w-[34em] text-lg text-soft leading-relaxed">
            Tell us on a short call. If we can find them, we'll show you how. If we can't, we'll say so.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <CallLink>Book a 15-minute call</CallLink>
            <Link to="/SampleList" className="btn-quiet">Get 10 free leads</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
