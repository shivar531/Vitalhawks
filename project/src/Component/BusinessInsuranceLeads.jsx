import React, { useState } from "react";
import SixLayerTag from "./SixLayerTag";
import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";
import useSeo from "../utils/useSeo";
import RelatedGuides from "./RelatedGuides";

// For teams that SELL business insurance and need the people who BUY it.
// (/insurance-contact-data is the opposite: contacts inside insurance firms.)
// The table is an example layout: no real person, number or company is shown.
const INDUSTRIES = ["Fintech", "IT services", "Manufacturing", "Healthcare", "Logistics"];
const TITLES = ["CFO", "HR Head", "Founder", "CTO", "Company Secretary"];
const CITIES = ["Bengaluru", "Mumbai", "Delhi NCR", "Hyderabad", "Pune", "Chennai"];
const SIZES = ["51–200", "201–500", "501–1,000", "1,000+"];
const ROWS = [
  ["CFO", "Bengaluru", "201–500"],
  ["HR Head", "Mumbai", "501–1,000"],
  ["Founder", "Delhi NCR", "51–200"],
  ["CTO", "Hyderabad", "1,000+"],
];

const POLICIES = [
  ["Group health and accident", "HR Head, CHRO, Founder at smaller companies"],
  ["Cyber insurance", "CTO, CISO, CFO"],
  ["D&O and liability", "CFO, Founder, Company Secretary"],
  ["Property, fire and marine", "CFO, Plant Head, Admin Head"],
];

const PRICES = [
  ["₹29", "per lead"],
  ["₹26", "at 5,000 leads"],
  ["₹24", "at 10,000 leads"],
];

const INCLUDED = [
  "Direct mobile and work email of each decision-maker",
  "Researched fresh for your order and verified by our team",
  "Every wrong number replaced free within 48 hours on paid plans",
  "Up to 2,000 contacts delivered a day",
  "A CRM-ready CSV your team can upload and start calling",
];

const faqs = [
  {
    q: "Are these people already looking for insurance?",
    a: "No, and we won't tell you they are. These are the people who decide on insurance at the companies you choose. Your team starts the conversation with the right person.",
  },
  {
    q: "Can I choose the companies?",
    a: "Yes. Send us your company list, or give us the industry, city and size and we research the companies for you.",
  },
  {
    q: "Why are the numbers hidden on this page?",
    a: "Because they belong to real people. We share contacts privately with the business that asks for them.",
  },
  {
    q: "How fast can I get 1,000 contacts?",
    a: "Within a day. 5,000 take about 3 days and 10,000 about 5 days.",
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

const FIELD =
  "mt-1 block w-full h-12 px-3 rounded-lg border border-line bg-white text-ink text-base font-normal";
const WRAP = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8";

function Pick({ id, label, value, onChange, options, all }) {
  return (
    <label htmlFor={id} className="block text-sm font-semibold">
      {label}
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={FIELD}>
        {all && <option value="">{all}</option>}
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

function Lock() {
  return (
    <svg viewBox="0 0 12 14" className="inline w-3 h-3.5 ml-1.5 align-[-1px]" role="img" aria-label="locked">
      <path d="M3 6V4a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <rect x="1" y="6" width="10" height="7" rx="1.5" fill="currentColor" />
    </svg>
  );
}

export default function BusinessInsuranceLeads() {
  useSeo({ path: "/business-insurance-leads" });

  const [industry, setIndustry] = useState("Fintech");
  const [title, setTitle] = useState("");
  const [city, setCity] = useState("");
  const [size, setSize] = useState("");
  const [typedNeed, setTypedNeed] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", mobile: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const need =
    typedNeed ??
    `${title || "Decision-makers"}, ${industry}, ${city || "all India"}${size ? `, ${size} employees` : ""}`;
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  // Same EmailJS service and template as /SampleList, so no new settings.
  const submit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_POPUP_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          company: "",
          plan: "BUSINESS INSURANCE LEADS: FREE 10-LEAD REQUEST",
          target_roles: need,
          message: `Free 10-lead request (from /business-insurance-leads)\nTarget: ${need}\nName: ${form.name}\nEmail: ${form.email}\nMobile: ${form.mobile || "not given"}`,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      setStatus("sent");
      if (window.gtag) {
        window.gtag("event", "conversion", {
          send_to: "AW-18349280524/Hbz3CKDmu9YcEIyaz61E",
          value: 1.0,
          currency: "INR",
        });
      }
    } catch (err) {
      console.error("EmailJS Error:", err);
      setStatus("failed");
    }
  };

  return (
    <div className="bg-page text-ink overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero with the list builder */}
      <section className="on-plum bg-plum">
        <div className={`${WRAP} pt-28 sm:pt-36 pb-14`}>
          <div><SixLayerTag /></div>
          <p className="text-sm text-accent mb-4">Business insurance leads in India</p>
          <h1 className="text-4xl sm:text-5xl max-w-5xl">
            Who actually signs off on business insurance at the companies you want to sell to?
          </h1>
          <p className="mt-5 text-soft text-lg leading-relaxed max-w-2xl">
            Get the direct mobile numbers and verified emails of the CFOs, HR heads and founders who decide on it.
          </p>
        </div>
      </section>
      <section className="bg-plum pb-14">
        <div className={WRAP}>
          <div className="rounded-2xl bg-white text-ink p-4 sm:p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Pick id="bil-industry" label="Industry" value={industry} onChange={setIndustry} options={INDUSTRIES} />
              <Pick id="bil-title" label="Who decides" value={title} onChange={setTitle} options={TITLES} all="All decision-makers" />
              <Pick id="bil-city" label="City" value={city} onChange={setCity} options={CITIES} all="All India" />
              <Pick id="bil-size" label="Company size" value={size} onChange={setSize} options={SIZES} all="Any size" />
            </div>

            <table className="w-full mt-5 text-left text-[15px]">
              <thead className="text-sm text-mute hidden md:table-header-group">
                <tr>
                  {["Decision-maker", "Company", "Mobile", "Email"].map((h) => (
                    <th key={h} className="font-medium py-3 pr-3 border-b border-line">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([t, c, s]) => (
                  <tr key={t} className="grid grid-cols-2 gap-x-3 gap-y-1 py-3 border-b border-line md:table-row">
                    <td className="font-semibold md:py-3 md:pr-3">{title || t}</td>
                    <td className="md:py-3 md:pr-3">
                      {industry}, {city || c}
                      <span className="block text-sm text-mute">{size || s} employees</span>
                    </td>
                    <td className="whitespace-nowrap text-accent md:py-3 md:pr-3">+91 ••••• •••••<Lock /></td>
                    <td className="whitespace-nowrap text-accent md:py-3 md:pr-3">••••@••••<Lock /></td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-soft max-w-md">
                Example of how your list looks. Names, numbers and emails are shared privately with you, never published here.
              </p>
              <a href="#get-numbers" className="shrink-0 text-center px-6 py-3.5 rounded-lg bg-call hover:bg-call-deep text-white font-medium transition">
                Get these numbers
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className={`${WRAP} py-14 lg:py-20 grid md:grid-cols-2 gap-6 md:gap-16`}>
        <h2 className="text-3xl sm:text-4xl">How much of your team's day goes into finding the right person?</h2>
        <div className="text-soft text-lg leading-relaxed space-y-4">
          <p>How many calls this week went to a wrong number? And when somebody did pick up, how often could they actually say yes?</p>
          <p>It seems like selling the policy isn't the hard part. Getting to the person who can buy it is.</p>
        </div>
      </section>

      {/* Policy to decision-maker */}
      <section className="bg-surface">
        <div className={`${WRAP} py-14 lg:py-20`}>
          <h2 className="text-3xl sm:text-4xl">Which policy are you selling?</h2>
          <p className="mt-4 text-soft text-lg max-w-2xl">
            The person who decides changes with the cover. Tell us the policy and we build the list around the right people.
          </p>
          <div className="mt-8 grid md:grid-cols-2 md:gap-x-12">
            {POLICIES.map(([name, who]) => (
              <div key={name} className="py-5 border-t border-line">
                <h3 className="text-lg">{name}</h3>
                <p className="mt-1 text-soft">{who}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you get and price */}
      <section className={`${WRAP} py-14 lg:py-20 grid md:grid-cols-2 gap-8 md:gap-16`}>
        <div>
          <h2 className="text-3xl sm:text-4xl">What reaches your sales team</h2>
          <div className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
            {PRICES.map(([p, l]) => (
              <div key={p}>
                <p className="text-3xl font-semibold text-accent">{p}</p>
                <p className="text-sm text-soft">{l}</p>
              </div>
            ))}
          </div>
          <p className="mt-6">
            <Link to="/Pricing" className="text-accent underline">See full pricing</Link>
          </p>
        </div>
        <ul>
          {INCLUDED.map((t) => (
            <li key={t} className="py-3.5 border-b border-line">{t}</li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="bg-surface">
        <div className={`${WRAP} py-14 lg:py-20`}>
          <h2 className="text-3xl sm:text-4xl mb-6">Common questions</h2>
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group border-t border-line">
              <summary className="flex justify-between gap-4 py-4 cursor-pointer list-none font-medium">
                {f.q}
                <span className="text-accent text-xl leading-none group-open:rotate-45 transition">+</span>
              </summary>
              <p className="pb-5 text-soft max-w-3xl leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Request form */}
      <section id="get-numbers" className="bg-plum">
        <div className={`${WRAP} py-14 lg:py-20 grid md:grid-cols-2 gap-8 md:gap-16`}>
          <div className="on-plum">
            <h2 className="text-3xl sm:text-4xl">What would change if your team only spoke to people who can decide?</h2>
            <p className="mt-4 text-soft text-lg leading-relaxed">
              Tell us who you want to reach. We build the first 10 contacts free, so you can judge them yourself.
            </p>
          </div>
          <div className="rounded-2xl bg-white text-ink p-5 sm:p-7">
            {status === "sent" ? (
              <div role="status">
                <h3 className="text-2xl">We've got your request</h3>
                <p className="mt-3 text-soft">We'll email your 10 contacts to {form.email}.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <label htmlFor="bil-need" className="block text-sm font-semibold">
                  Who you want to reach
                  <input id="bil-need" required value={need} onChange={(e) => setTypedNeed(e.target.value)} className={FIELD} />
                </label>
                <label htmlFor="bil-name" className="block text-sm font-semibold">
                  Your name
                  <input id="bil-name" required autoComplete="name" value={form.name} onChange={set("name")} className={FIELD} />
                </label>
                <label htmlFor="bil-email" className="block text-sm font-semibold">
                  Work email
                  <input id="bil-email" type="email" required autoComplete="email" value={form.email} onChange={set("email")} className={FIELD} />
                </label>
                <label htmlFor="bil-mobile" className="block text-sm font-semibold">
                  Mobile (optional)
                  <input id="bil-mobile" type="tel" autoComplete="tel" value={form.mobile} onChange={set("mobile")} className={FIELD} />
                </label>
                <button type="submit" disabled={status === "sending"} className="w-full py-3.5 rounded-lg bg-call hover:bg-call-deep text-white font-medium transition disabled:opacity-60">
                  {status === "sending" ? "Sending..." : "Get my 10 contacts"}
                </button>
                {status === "failed" && (
                  <p role="alert" className="text-bad text-sm">
                    Your request didn't go through. Please try again, or email{" "}
                    <a href="mailto:info@vitalhawks.com" className="underline">info@vitalhawks.com</a>.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      <RelatedGuides
        heading="Related lists"
        links={[
          { name: "CFO database", path: "/cfo-database" },
          { name: "HR director database", path: "/hr-director-database" },
          { name: "CXO database India", path: "/cxo-database-india" },
          { name: "Financial services contacts", path: "/financial-services" },
          { name: "Contacts inside insurance companies", path: "/insurance-contact-data" },
          { name: "Pricing", path: "/Pricing" },
        ]}
      />
    </div>
  );
}
