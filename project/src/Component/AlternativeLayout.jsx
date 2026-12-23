import React, { useState } from "react";
import { Link } from "react-router-dom";
import useSeo from "../utils/useSeo";

/**
 * Shared layout for "alternative to X" pages.
 * Every competitor claim passed in must be factual and fair —
 * we describe what each tool is genuinely good at, then explain
 * the structural difference: they sell software, we deliver a list.
 */
const ALL_ALTERNATIVES = [
  { name: "Dun & Bradstreet", path: "/dun-and-bradstreet-alternative" },
  { name: "Denave", path: "/denave-alternative" },
  { name: "Apollo", path: "/apollo-alternative" },
  { name: "ZoomInfo", path: "/zoominfo-alternative" },
  { name: "Lusha", path: "/lusha-alternative" },
  { name: "Cognism", path: "/cognism-alternative" },
  { name: "Clearbit", path: "/clearbit-alternative" },
  { name: "Hunter", path: "/hunter-alternative" },
  { name: "Snov.io", path: "/snov-io-alternative" },
  { name: "UpLead", path: "/uplead-alternative" },
  { name: "RocketReach", path: "/rocketreach-alternative" },
  { name: "Seamless.AI", path: "/seamless-ai-alternative" },
  { name: "SignalHire", path: "/signalhire-alternative" },
  { name: "Kaspr", path: "/kaspr-alternative" },
  { name: "Adapt.io", path: "/adapt-io-alternative" },
  { name: "Ampliz", path: "/ampliz-alternative" },
  { name: "Clay", path: "/clay-alternative" },
];

// Added to every comparison page so buyers (and AI answers) always get
// price and the free-sample offer in plain words.
const SHARED_FAQS = [
  {
    q: "How much does VitalHawks cost?",
    a: "$0.40 per verified lead (down to $0.36 on 10,000 leads). Each lead is built around the person's direct mobile number, with their work email alongside. There are no seats, credits or subscription, and you only pay for the list you ask for.",
  },
  {
    q: "What happens if a mobile number is wrong?",
    a: "On paid plans, any direct mobile number that turns out to be wrong is replaced free. US mobile numbers are also checked against the National Do Not Call Registry before delivery, so your team knows which ones are on it.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. Send us the segment you would normally build (job titles, industry, company size, location) and we will send 10 verified leads free, so you can check them against what you get today.",
  },
];

export default function AlternativeLayout({ data }) {
  const [open, setOpen] = useState(null);

  const faqs = [
    ...data.faqs,
    ...SHARED_FAQS.filter((s) => !data.faqs.some((f) => f.q === s.q)),
  ];

  const table = [
    ...data.table,
    {
      label: "What you keep",
      them:
        data.themKeep ||
        `Depends on ${data.competitor}'s terms - check what happens to exported data if you cancel`,
      us: "The verified file is yours - no seats, no renewal to keep access",
    },
    {
      label: "Price",
      them: data.themPrice || `Subscription - see ${data.competitor}'s pricing page for current plans`,
      us: "$0.40 per verified lead with direct mobile (down to $0.36 on 10,000 leads)",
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

  // FAQ schema is rendered inline below (so it is in the prerendered HTML
  // that non-JavaScript crawlers read), not injected by useSeo.
  useSeo({
    title: data.title,
    description: data.description,
    path: data.path,
  });

  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <p className="text-sm text-accent mb-4 ">
          {data.competitor} Alternative
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          {data.competitor} alternative
          <br />
          <span className="">
            with human-verified direct mobiles
          </span>
        </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
          {data.heroSub}
        </p>

        <div className="mt-10 flex items-center justify-center">
          <Link
            to="/Contact"
            className="px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
          >
            Get a free sample list
          </Link>
        </div>
      </section>

      {/* Short answer - first thing search engines and AI answers read */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
            The short answer
          </h2>
          <p className="text-soft text-lg leading-relaxed">
            {data.shortAnswer ||
              `If you use ${data.competitor} mainly to build prospect lists, VitalHawks is a done-for-you alternative: you send a brief (job titles, industry, company size, location), our team researches and human-verifies every contact, and you get a finished list built around the direct mobile numbers of the decision-makers, with work emails alongside. Wrong mobile numbers are replaced free, and US mobiles are checked against the National Do Not Call Registry. It costs $0.40 per verified lead (down to $0.36 on 10,000 leads), with no seats or credits, and you can test 10 free verified leads from your own segment first.`}
          </p>
        </div>
      </section>

      {/* Fair play — what the competitor is good at */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
            First, what {data.competitor} does well
          </h2>
          <p className="text-soft leading-relaxed mb-4">{data.fairPlay}</p>
          <p className="text-mute text-sm leading-relaxed">
            It isn't a bad product, and you may be right to keep it. The real
            question is whether a self-serve database is the right shape for
            what you're trying to do right now.
          </p>
        </div>
      </section>

      {/* How the competitor charges (checked on its own pricing page) */}
      {data.pricing && (
        <section className="relative z-10 border-t border-line">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
              How {data.competitor} pricing works
            </h2>
            <ul className="text-soft leading-relaxed space-y-3 mb-6">
              {data.pricing.points.map((pt) => (
                <li key={pt} className="tick">{pt}</li>
              ))}
            </ul>
            {data.pricing.perContact && (
              <p className="text-soft leading-relaxed mb-4">{data.pricing.perContact}</p>
            )}
            <p className="text-soft leading-relaxed mb-4">
              With VitalHawks there are no seats or credits: $0.40 per verified
              lead (down to $0.36 on 10,000 leads), with the direct mobile number and work email
              included and human-verified.
            </p>
            <p className="text-xs text-mute leading-relaxed">
              Checked on {data.competitor}'s own{" "}
              <a
                href={data.pricing.sourceUrl}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="underline"
              >
                pricing page
              </a>{" "}
              on {data.pricing.checked}. Plans and prices change, so check
              their page for current figures.
            </p>
          </div>
        </section>
      )}

      {/* The difference */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            The difference isn't features. It's who does the work.
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            {data.competitor} sells you access to a database and a set of
            filters. You search, you filter, you spend credits, you export, you
            clean, you check what bounced. VitalHawks sells you the finished
            list.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <p className="text-xs text-mute mb-4">
                The self-serve tool model
              </p>
              <ul className="text-soft text-sm leading-relaxed space-y-3">
                <li className="tick">You subscribe, whether you use it or not</li>
                <li className="tick">Your team does the searching and filtering</li>
                <li className="tick">Credits burn on records you end up discarding</li>
                <li className="tick">You find out what's wrong after your SDR calls it</li>
                <li className="tick">Coverage is whatever the database happens to hold</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-tint p-6 lg:p-8">
              <p className="text-sm text-accent mb-4">
                The VitalHawks model
              </p>
              <ul className="text-soft text-sm leading-relaxed space-y-3">
                <li className="tick">You brief us once — roles, industry, geography</li>
                <li className="tick">Our team builds and human-verifies the list</li>
                <li className="tick">You pay per verified contact, not per subscription</li>
                <li className="tick">Direct mobile numbers first, work emails alongside</li>
                <li className="tick">Wrong mobile numbers replaced free; US mobiles checked against the Do Not Call list</li>
                <li className="tick">Up to 2,000 fresh contacts delivered a day, researched for your order</li>
              </ul>
            </div>
          </div>
        </div>
      </section>


      {/* Comparison table */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            {data.competitor} vs VitalHawks
          </h2>
          <p className="text-soft max-w-2xl mb-8">
            A like-for-like look at how the two models work. These are
            structural differences, not a scorecard — each suits a different
            way of working.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-surface border-b border-line">
                  <th className="px-5 py-4 font-medium text-soft w-1/3">
                    &nbsp;
                  </th>
                  <th className="px-5 py-4 font-medium text-soft">
                    {data.competitor}
                  </th>
                  <th className="px-5 py-4 font-medium text-accent">
                    VitalHawks
                  </th>
                </tr>
              </thead>
              <tbody>
                {table.map((row, i) => (
                  <tr
                    key={row.label}
                    className={
                      i % 2 === 0
                        ? "border-b border-line"
                        : "border-b border-line bg-surface"
                    }
                  >
                    <td className="px-5 py-4 text-soft align-top">
                      {row.label}
                    </td>
                    <td className="px-5 py-4 text-soft align-top">
                      {row.them}
                    </td>
                    <td className="px-5 py-4 text-ink align-top">
                      {row.us}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-mute mt-4 leading-relaxed">
            {data.tableNote}
          </p>

          <p className="text-sm text-soft mt-6 leading-relaxed">
            Related guides:{" "}
            <Link to="/b2b-mobile-number-list" className="text-accent underline">
              buy a B2B mobile number list
            </Link>
            ,{" "}
            <Link to="/done-for-you-lead-lists" className="text-accent underline">
              done-for-you lead lists
            </Link>
            ,{" "}
            <Link to="/custom-lead-list-vs-database" className="text-accent underline">
              custom list vs B2B database
            </Link>{" "}
            and{" "}
            <Link to="/b2b-lead-list-pricing" className="text-accent underline">
              B2B lead list pricing
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Why done-for-you */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why a database isn't enough
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            It seems like your team already has a database and still can't
            reach the person who decides. Databases are built for breadth.
            Reaching the right decision-maker takes more than that.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Mobile-first, not inbox-first
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                The fastest conversations start with a phone call. A work
                email you can't follow up by phone is half a
                contact.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Beyond the obvious companies
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Well-known tech companies are covered by everyone. Manufacturers,
                hospitals and regional firms are where database
                coverage thins — and where our researchers dig in.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Not everyone is on a profile page
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Plant heads, quality leaders, hospital administrators and
                promoters often have no active professional profile. Tools built
                on profile data simply don't have them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Honest guidance */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-8">
            When to use which
          </h2>

          <div className="space-y-5">
            <div className="rounded-xl border border-line bg-surface p-6">
              <p className="font-medium mb-2 text-ink">
                Stay with {data.competitor} if…
              </p>
              <p className="text-soft text-sm leading-relaxed">
                {data.stayIf}
              </p>
            </div>

            <div className="rounded-xl border border-line bg-tint p-6">
              <p className="font-medium mb-2 text-accent">
                Talk to us if…
              </p>
              <p className="text-soft text-sm leading-relaxed">
                you need direct mobile numbers that
                actually connect, you'd rather brief someone than run searches
                yourself, or you want a list you can start calling tomorrow
                morning without cleaning it first.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-sm text-accent mb-4">
            What we can do
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6 max-w-3xl">
            Built for volume: up to 2,000 fresh contacts a day.
          </h2>
          <p className="text-soft max-w-3xl mb-8 leading-relaxed">
            Proof it holds up at scale: a leading marketplace needed verified contacts
            delivered continuously, at volume, without their team stopping to
            clean data. We delivered 500–600 human-verified contacts every
            working day for three consecutive weeks — no drop in accuracy from
            day one to day twenty-one.
          </p>

          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">500–600</p>
              <p className="text-xs text-mute mt-1">a day for a marketplace, 3 weeks straight</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">100%</p>
              <p className="text-xs text-mute mt-1">accuracy guarantee — every wrong number replaced free</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">2,000</p>
              <p className="text-xs text-mute mt-1">fresh contacts delivered a day</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">No</p>
              <p className="text-xs text-mute mt-1">subscription or seats</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
            Common questions
          </h2>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <div key={f.q} className="rounded-xl border border-line bg-surface">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  className="w-full flex items-center justify-between text-left px-5 py-4"
                >
                  <h3 className="font-medium text-base">{f.q}</h3>
                  <span className="text-accent text-xl shrink-0 ml-4">
                    {open === i ? "−" : "+"}
                  </span>
                </button>
                {/* Answer stays in the HTML (only visually collapsed) so
                    crawlers that don't run JavaScript can still read it. */}
                <p
                  className={`px-5 pb-5 text-soft text-sm leading-relaxed ${open === i ? "" : "hidden"}`}
                >
                  {f.a}
                </p>
              </div>
            ))}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          />
        </div>
      </section>


      {/* Legal notice */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="text-xs text-mute leading-relaxed">
            <span className="text-mute">About this comparison:</span>{" "}
            {data.competitor} and its logo are trademarks of their respective
            owner. VitalHawks is not affiliated with, endorsed by, sponsored by,
            or connected to {data.competitor}. The {data.competitor} name is
            used here only to identify the product being compared, as permitted
            for honest comparative reference. Statements about{" "}
            {data.competitor} on this page are drawn from publicly available
            information — the vendor's own published materials and independent
            industry reviews — and reflect our understanding as of{" "}
            {data.asOf}. Products change: features, coverage and pricing may
            have been updated since, and we encourage you to verify current
            details directly with {data.competitor} before deciding. Claims
            about VitalHawks describe our own service and guarantee. If you
            believe anything on this page is inaccurate, please tell us at
            info@vitalhawks.com and we will correct it promptly.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-line on-plum bg-plum p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">
              Would it be a bad idea to compare before you renew?
            </h2>
            <p className="mt-2 text-soft text-base leading-relaxed">
              Tell us the exact list you'd build in {data.competitor}. We'll
              send 10 free verified leads to that brief, so you can compare
              both yourself and decide.
            </p>
          </div>
          <div className="relative z-10 mt-2 md:mt-0 shrink-0">
            <Link
              to="/Contact"
              className="inline-block px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
            >
              Request a sample
            </Link>
          </div>
        </div>
      </section>

      {/* Other alternatives */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl md:text-3xl text-ink">
            See how we compare to others
          </h2>
          <p className="mt-3 text-soft text-base leading-relaxed max-w-2xl">
            Take a sample and use it yourself, rather than us telling you all
            the good things about us. We&apos;d love to hear from you.
          </p>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {ALL_ALTERNATIVES.filter((a) => a.path !== data.path).map((a) => (
              <Link
                key={a.path}
                to={a.path}
                className="block px-4 py-3 rounded-lg border border-line bg-surface text-sm text-soft hover:text-ink hover:border-line transition"
              >
                {a.name} alternative
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
