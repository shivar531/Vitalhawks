import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "How much does a law firm contact list cost?",
    a: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. It is a one-off purchase: no seats, no subscription, and you keep the file.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. Tell us the kind of firms and the roles you want to reach and we build 10 verified leads to that exact brief for free. Dial the mobiles, check the emails with your own verifier and the people on LinkedIn and the firm's own website, then decide.",
  },
  {
    q: "Who should I contact at a law firm?",
    a: "It depends on firm size and what you sell. At small and solo practices the founding or managing partner usually decides everything. At mid-size firms, operational purchases often sit with the firm administrator, executive director or COO (in the UK, often the practice manager). At large firms, software and services usually go through the COO, CIO or IT director, the CFO or finance director, the CMO or business development director, or a head of knowledge or innovation, with partners involved for anything that touches client work.",
  },
  {
    q: "Can you filter by practice area, firm size and location?",
    a: "Yes. Every list is built around your ICP: practice areas such as personal injury, family, corporate, employment, real estate, IP or litigation; firm size from solo practices to large national firms; and location down to state, city or region in the US, UK and UAE.",
  },
  {
    q: "Do you provide direct mobile numbers of attorneys and partners?",
    a: "Yes. Every lead is built around the decision-maker's direct mobile number, with a verified work email alongside. Law firm reception and assistants screen most calls to partners, so a direct mobile is usually how you actually reach the person who decides.",
  },
  {
    q: "Is this a list of every lawyer in a state?",
    a: "No. We do not sell bulk files of every licensed attorney. We build a list of the decision-makers at the firms that fit your brief. If you need a full directory of practising lawyers, bar and law society directories are the source for that, without direct mobiles.",
  },
  {
    q: "How accurate is the data?",
    a: "Every list comes with a 100% accuracy guarantee: on paid plans, every wrong direct mobile number is replaced free within 48 hours. Every contact is researched fresh and human-verified, not exported from a stale database.",
  },
  {
    q: "Can I cold call law firm mobiles in the US and UK?",
    a: "US mobile numbers on our lists are checked against the National Do Not Call Registry before delivery, and the rules for calling and texting mobiles still apply to how you contact them. UK mobile numbers are checked against TPS and CTPS. Many UK law firms are partnerships or LLPs, so both registers matter. Read our guide to US cold calling rules for mobiles and our privacy policy, and take legal advice for your own campaign.",
  },
  {
    q: "How fast can we get a list?",
    a: "Send us your brief and we deliver up to 2,000 fresh contacts a day: 1,000 leads within a day, 5,000 in about 3 days and 10,000 in about 5 days.",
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

const sizeRows = [
  {
    size: "Solo and small firms",
    who: "Founding or managing partner, sometimes an office or practice manager",
    reach: "The partner's direct mobile. The main line usually goes to reception or an answering service.",
  },
  {
    size: "Mid-size firms",
    who: "Managing partner, firm administrator or executive director (UK: practice manager), practice group leaders",
    reach: "Mobile of the administrator for operations and vendors; the partner for anything client-facing",
  },
  {
    size: "Large national and international firms",
    who: "COO, CFO or finance director, CIO or IT director, CMO or business development director, head of knowledge or innovation",
    reach: "Mobile and work email of the function head, plus the partner who sponsors the area",
  },
];

const compareRows = [
  {
    label: "What you get",
    bulk: "Every attorney the seller has, often the firm's main line and a generic inbox (info@, reception@)",
    custom: "Only the firms and roles you asked for, led by the decision-maker's direct mobile",
  },
  {
    label: "Who is on it",
    bulk: "Associates, retired and in-house lawyers mixed in with partners",
    custom: "The people who decide at each firm: partners, administrators and function heads",
  },
  {
    label: "Who checks it",
    bulk: "Usually nobody after export; the age of the data is often unknown",
    custom: "Every mobile and work email human-verified before delivery",
  },
  {
    label: "Filters",
    bulk: "State and a broad practice category",
    custom: "Practice area, firm size, city or region, and exact roles",
  },
  {
    label: "Price model",
    bulk: "Low flat price for a big file, or credits per contact",
    custom: "₹29 per lead (India) or ₹36, about $0.40 (international)",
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
  { to: "/financial-services", label: "Financial services database" },
  { to: "/real-estate-database", label: "Real estate database" },
  { to: "/ceo-database", label: "CEO database" },
  { to: "/cio-database", label: "CIO database" },
  { to: "/cmo-database", label: "CMO database" },
  { to: "/b2b-contact-lists-by-role", label: "Contact lists by role" },
  { to: "/b2b-mobile-number-list", label: "B2B mobile number list" },
  { to: "/b2b-data-uk", label: "UK B2B lead lists" },
  { to: "/b2b-cold-calling-mobile-rules", label: "US cold calling rules for mobiles" },
  { to: "/Pricing", label: "Pricing" },
];

export default function LawFirmDatabase() {
  useSeo({
    title: "Law Firm Database, Attorney Mobiles from ₹24 | VitalHawks",
    description:
      "Direct mobiles of managing partners and firm administrators at US, UK and UAE law firms, human-verified with work emails. From ₹24 a lead, 10 free leads.",
    path: "/law-firm-database",
  });

  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase">
          Law Firm &amp; Attorney Contacts
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          Law firm database for US, UK &amp; UAE,
          <br />
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
            led by direct mobiles.
          </span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          How many of your calls to a law firm end at reception, and how many emails to a partner get read between billable hours? Direct mobile numbers and verified work emails of managing partners, firm administrators and practice heads, filtered by practice area, firm size and location. Researched fresh, human-verified, up to 2,000 contacts delivered a day.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-purple-400/30 bg-purple-500/10 p-5 text-left">
          <p className="text-sm font-semibold text-purple-300 mb-1">Short answer</p>
          <p className="text-gray-300 text-sm leading-relaxed">
            VitalHawks builds custom lists of law firm decision-makers
            (managing partners, firm administrators and COOs, practice group
            leaders, and the heads of IT, finance and marketing), led by their
            direct mobile numbers, for sales teams selling into the US, UK and
            UAE. Every mobile number and work email is human-verified and
            backed by a 100% accuracy guarantee: every wrong mobile number is
            replaced free within 48 hours on paid plans. It costs ₹29 per lead
            for India contacts and ₹36 (about $0.40) for international contacts, and you can get 10 verified leads built to your brief for
            free first.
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

      {/* The gap */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why law firms are hard to reach from an attorney email list
          </h2>
          <p className="text-gray-400 max-w-2xl mb-10">
            It seems like most attorney lists answer the question "who is a
            lawyer?" when what you need to know is "who buys?"
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">Reception screens every call</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Law firms are built to protect partners' time. The main line
                goes to reception or an assistant, and cold calls rarely get
                past them. A direct mobile reaches the person.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">The lawyer is often not the buyer</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                At mid-size and large firms, software, services and suppliers
                are usually chosen by the firm administrator, COO or a function
                head, not by the attorney whose name is on the door.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">Lawyers move firms</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Partners and teams change firms, and titles differ between the
                US and UK. We check that each person is still at the firm, in
                the role you asked for, before the list reaches you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who decides by firm size */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Who to contact at a law firm, by firm size
          </h2>
          <p className="text-gray-400 max-w-2xl mb-8">
            A general guide. Every firm is different, which is why we check
            who actually decides at each one.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-gray-300">
                <tr>
                  <th className="px-4 py-3 font-medium">Firm size</th>
                  <th className="px-4 py-3 font-medium">Who usually decides</th>
                  <th className="px-4 py-3 font-medium text-purple-300">How to reach them</th>
                </tr>
              </thead>
              <tbody>
                {sizeRows.map((r) => (
                  <tr key={r.size} className="border-t border-white/10 align-top">
                    <td className="px-4 py-3 font-medium text-gray-200">{r.size}</td>
                    <td className="px-4 py-3 text-gray-400">{r.who}</td>
                    <td className="px-4 py-3 text-gray-300">{r.reach}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Roles + firms */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Who we help you reach</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-purple-300">Law firm roles we cover</h3>
              <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
                <li>→ Managing, founding and name partners</li>
                <li>→ Practice group leaders and department heads</li>
                <li>→ Firm administrators, executive directors and COOs</li>
                <li>→ Practice managers (UK)</li>
                <li>→ CFOs and finance directors</li>
                <li>→ CIOs, IT directors and heads of knowledge or innovation</li>
                <li>→ CMOs and business development directors</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-purple-300">Firms we cover</h3>
              <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
                <li>→ Solo practices and small firms</li>
                <li>→ Mid-size regional firms</li>
                <li>→ Large national and international firms</li>
                <li>→ Plaintiff firms: personal injury, employment, mass torts</li>
                <li>→ Business law: corporate, IP, real estate, litigation</li>
                <li>→ Family, estate planning and other consumer practices</li>
                <li>→ UK solicitors' firms and international firms in the UAE</li>
              </ul>
              <p className="mt-4 text-gray-500 text-xs leading-relaxed">
                Selling to in-house legal teams instead? Tell us the companies
                you want and we build a list of their general counsel and heads
                of legal. Selling to banks, lenders and insurers too? See the{" "}
                <Link to="/financial-services" className="text-purple-300 underline">
                  financial services database
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What each lead includes */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6">What each lead includes</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-sm">
            {["Name", "Job title", "Company", "Direct mobile number", "Verified work email"].map((f) => (
              <li
                key={f}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-gray-300"
              >
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Bulk vs custom */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Bulk attorney email list vs a custom law firm list
          </h2>
          <p className="text-gray-400 max-w-2xl mb-8">
            Large files of lawyers are easy to find. Here is what changes when
            the list is built to your brief instead.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-gray-300">
                <tr>
                  <th className="px-4 py-3 font-medium"></th>
                  <th className="px-4 py-3 font-medium">Bulk attorney list</th>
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
            sample built to your own criteria, dial a few of the mobiles, run
            the emails through your own verifier and check each person on the
            firm's own website. Calling US mobiles? Read our{" "}
            <Link to="/b2b-cold-calling-mobile-rules" className="text-purple-300 underline">
              guide to US cold calling rules for mobiles
            </Link>
            . Calling the UK? See how we screen against TPS and CTPS on our{" "}
            <Link to="/b2b-data-uk" className="text-purple-300 underline">
              UK lead lists page
            </Link>{" "}
            and our{" "}
            <Link to="/Privacy" className="text-purple-300 underline">
              privacy policy
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Proof */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-sm tracking-[0.2em] text-purple-400 uppercase mb-4">Built for scale</p>
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6 max-w-3xl">
            500–600 verified contacts a day. Every day. For three weeks.
          </h2>
          <p className="text-gray-400 max-w-3xl mb-8 leading-relaxed">
            When a leading marketplace needed verified contacts delivered
            continuously, at volume, we delivered 500–600 human-verified contacts
            every working day for three consecutive weeks, with no drop in
            accuracy from day one to day twenty-one. Whether you need one
            targeted list of law firms in one city or steady delivery across
            the sector, the process is the same.
          </p>

          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">100%</p>
              <p className="text-xs text-gray-500 mt-1">accuracy guarantee, every wrong number replaced free</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">Up to 2,000</p>
              <p className="text-xs text-gray-500 mt-1">fresh contacts delivered a day</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">From ₹24</p>
              <p className="text-xs text-gray-500 mt-1">per verified lead</p>
            </div>
          </div>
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
              Would it be a bad idea to call 10 law firm decision-makers from your own target first?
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
