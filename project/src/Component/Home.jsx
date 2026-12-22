import React, { useState } from "react";
import { Link } from "react-router-dom";
import Popupform from "./Popupform";
import { FiPhoneOff, FiLock, FiGlobe, FiShield, FiFileText } from "react-icons/fi";

const delivered = [
  { roles: "CEOs & Managing Directors", volume: "100,000+" },
  { roles: "Marketing Heads & CMOs", volume: "80,000+" },
  { roles: "Founders & Co-founders", volume: "50,102" },
  { roles: "HR Heads & CHROs", volume: "50,000+" },
  { roles: "Sales Heads & VPs of Sales", volume: "45,000+" },
  { roles: "CFOs & Finance Heads", volume: "31,123" },
  { roles: "COOs & Operations Heads", volume: "30,000+" },
  { roles: "CTOs & Tech Leaders", volume: "22,345" },
];

const industries = [
  "SaaS & Software",
  "Financial Services",
  "Enterprise IT",
  "BFSI",
  "Management Consulting",
  "Cybersecurity",
  "Healthcare IT",
  "Manufacturing",
  "Professional Services",
  "Staffing & Recruiting",
];

const HOME_FAQS = [
  {
    q: "What does VitalHawks sell?",
    a: "Custom B2B lead lists built around the people you sell to. Each lead has a direct mobile number and a verified work email, human-verified.",
  },
  {
    q: "Which markets do you cover?",
    a: "Decision-makers in the US, the UK and the UAE.",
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
  { name: "B2B mobile number lists", path: "/b2b-mobile-number-list" },
  { name: "Done-for-you lead lists", path: "/done-for-you-lead-lists" },
  { name: "Lead generation & appointment setting", path: "/lead-generation" },
  { name: "Industries we cover", path: "/Industries" },
  { name: "CFO database", path: "/cfo-database" },
  { name: "CEO database", path: "/ceo-database" },
  { name: "B2B data for the UK", path: "/b2b-data-uk" },
  { name: "B2B data for the UAE", path: "/b2b-data-uae" },
  { name: "Apollo alternative", path: "/apollo-alternative" },
  { name: "ZoomInfo alternative", path: "/zoominfo-alternative" },
  { name: "Lusha alternative", path: "/lusha-alternative" },
];

export default function Hero() {
  const [open, setOpen] = useState(false);
  return (
    <>
      {/*  HERO SECTION  */}
      <section className="relative bg-[#050507] text-white overflow-hidden">
        {/* Background Glow */}

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

        {/* HERO */}

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-10 text-center relative z-10">
          {/* Top Badge */}

          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-white/10 bg-white/5 text-sm text-gray-300">
            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
            Verified decision-maker data · Built for revenue teams
          </div>

          {/* Heading */}

          <h1 className="text-3xl sm:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
            How much of your team's week
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
              goes into finding who to call?
            </span>
          </h1>

          {/* Description */}

          <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            It sounds like your reps are good at selling and are stuck doing
            research instead. We build verified lists of direct mobile numbers
            and emails around the exact people you sell to, and deliver up to 2,000 fresh contacts a day, so those hours go back into real conversations.
          </p>

          <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-base leading-relaxed">
            VitalHawks builds custom, human-verified B2B lead lists for sales
            teams selling into the US, UK and UAE. Every lead has a direct
            mobile number and a verified work email, at ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, and you can test 10 free leads first.
          </p>

          {/* Buttons */}

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="p-5 sm:p-5 sm:p-4 sm:p-6 lg:p-8 lg:p-10">
              {/* BUTTON */}

              <a href="https://calendly.com/shiva-vitalhawks/15min" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition">See if we're a fit</a>

              <p className="mt-4 text-sm text-gray-500">
                If we're not the right fit, we'll tell you.
              </p>

              <p className="mt-3 text-sm">
                <Link to="/SampleList" className="text-purple-300 underline underline-offset-4 hover:text-white">
                  Or get 10 free verified leads first
                </Link>
              </p>

              {/* MODAL */}

              <Popupform isOpen={open} onClose={() => setOpen(false)} />
            </div>
          </div>
        </div>

        {/* STATS (tight attached) */}

        <div className="border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 md:grid-cols-3 gap-5 sm:p-4 sm:p-6 lg:p-8 text-center">
            <div>
              <h2 className="text-4xl font-semibold">
                80<span className="text-purple-500">hrs</span>
              </h2>

              <p className="text-gray-500 mt-2 text-sm">
                Saved per month per team
              </p>
            </div>

            <div>
              <h2 className="text-4xl font-semibold">350+</h2>

              <p className="text-gray-500 mt-2 text-sm">
                B2B revenue teams served
              </p>
            </div>

            <div>
              <h2 className="text-4xl font-semibold">2,000</h2>

              <p className="text-gray-500 mt-2 text-sm">
                Fresh contacts delivered a day
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DATA PROTECTION / TRUST BADGES */}
      <section className="bg-[#050507] text-white px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-xs tracking-[0.25em] text-emerald-400 mb-6">
            DATA PROTECTION &amp; COMPLIANCE
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {[
              { icon: <FiPhoneOff />, t: "DNC-Scrubbed", d: "US National Do Not Call Registry" },
              { icon: <FiLock />, t: "CCPA", d: "Opt-out & deletion requests honored" },
              { icon: <FiGlobe />, t: "GDPR-Aligned", d: "For EU & UK contacts" },
              { icon: <FiShield />, t: "Public Sources Only", d: "Business data — nothing scraped" },
              { icon: <FiFileText />, t: "DPA Available", d: "Data Processing Agreement on request" },
            ].map((b, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center gap-2 p-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04]"
              >
                <span className="w-10 h-10 flex items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  {b.icon}
                </span>
                <p className="text-sm font-medium text-gray-100">{b.t}</p>
                <p className="text-xs text-gray-500 leading-snug">{b.d}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-500 mt-4">
            Details in our{" "}
            <Link to="/Privacy" className="text-gray-300 underline underline-offset-2 hover:text-white">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="bg-[#050507] text-white px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto">
          {/* DELIVERED SO FAR */}
          <div className="mb-8 lg:mb-12 lg:mb-20">
            <p className="text-xs tracking-[0.3em] text-purple-400 mb-4">
              DELIVERED IN THE LAST 12 MONTHS
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-3">
              400,000+ verified decision-makers delivered
            </h2>

            <h3 className="text-gray-400 text-base sm:text-lg mb-6 lg:mb-10">
              Verified decision-maker contacts, built role by role.
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {delivered.map((d, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition duration-300"
                >
                  <p className="text-4xl font-light text-white mb-2">
                    {d.volume}
                  </p>
                  <p className="text-sm text-gray-200">{d.roles}</p>
                </div>
              ))}

              {/* NEXT COULD BE YOURS */}
              <a
                href="https://calendly.com/shiva-vitalhawks/15min"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-center p-6 rounded-2xl bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/20 hover:border-purple-500/50 transition duration-300"
              >
                <p className="text-2xl font-light text-white mb-2">
                  Who do you need to reach?
                </p>
                <p className="text-sm text-gray-300 mb-5">
                  Tell us the role and the market, and we'll tell you honestly
                  whether we can find them.
                </p>
                <span className="inline-flex items-center gap-2 text-sm text-purple-300">
                  Talk it through
                  <span className="group-hover:translate-x-1 transition">
                    →
                  </span>
                </span>
              </a>
            </div>

            <p className="text-sm text-gray-500 mt-6">
              Every contact is human-verified. 100% accuracy guarantee — every wrong mobile number replaced free.
            </p>
          </div>

          {/* INDUSTRIES */}
          <div className="mb-8 lg:mb-12 lg:mb-20">
            <p className="text-xs tracking-[0.3em] text-purple-400 mb-4">
              INDUSTRIES WE SERVE
            </p>

            <h3 className="text-gray-400 text-base sm:text-lg mb-6 lg:mb-10">
              If you sell into one of these sectors, you've probably felt how
              hard it is to reach the person who actually signs.
            </h3>

            {/* Logos Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:p-6">
              {industries.map((industry, i) => (
                <div
                  key={i}
                  className="flex items-center justify-center min-h-16 rounded-xl px-3 py-3 text-center 
                bg-white/5 border border-white/10 text-gray-500 
                hover:text-white hover:border-white/20 transition duration-300"
                >
                  {industry}
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10 mb-8 lg:mb-12 lg:mb-20"></div>

          {/* TESTIMONIALS */}
          <section className="bg-[#050507] text-white px-6 ">
            <div className="max-w-7xl mx-auto">
              {/* Header */}

              <div className="mb-8 lg:mb-14">
                <p className="text-sm tracking-[0.2em] text-purple-400 uppercase mb-4">
                  Testimonials
                </p>

                <h2 className="text-3xl sm:text-4xl md:text-4xl sm:text-5xl font-semibold mb-4">
                  What our clients say
                </h2>

                <p className="text-gray-400 max-w-xl">
                  What happened when their reps stopped researching and started
                  talking to the right people.
                </p>
              </div>

              {/* Cards */}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:p-4 sm:p-6 lg:p-8">
                {/* Card 1 */}

                <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-5 sm:p-4 sm:p-6 lg:p-8 backdrop-blur-xl">
                  <div className="text-purple-500 text-3xl mb-6">“</div>

                  <p className="text-gray-400 leading-relaxed mb-8">
                    As a founder of a mid-sized B2B services company, I needed
                    direct access to HR heads, CIOs, and operations leaders.
                    VitalHawks delivered a curated list in one day. Our reply
                    rates jumped — and so did our pipeline.
                  </p>

                  <div className="flex items-end justify-between mb-6">
                    <h3 className="text-4xl sm:text-5xl font-semibold text-emerald-400">
                      52.3%
                    </h3>

                    <span className="text-gray-500 text-sm">
                      outreach success rate
                    </span>
                  </div>

                  <div className="border-t border-white/10 pt-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-sm">
                      RK
                    </div>

                    <div>
                      <p className="text-sm">Rahul K.</p>

                      <p className="text-xs text-gray-500">
                        Founder, B2B Services Company
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card 2 */}

                <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-5 sm:p-4 sm:p-6 lg:p-8 backdrop-blur-xl">
                  <div className="text-purple-500 text-3xl mb-6">“</div>

                  <p className="text-gray-400 leading-relaxed mb-8">
                    As Head of Marketing at a financial services firm, I needed
                    a precise list of CFOs and co-founders. Within 48 hours I
                    had a tailored, verified list. We went from cold outreach to
                    booked meetings — 41.9% more of them.
                  </p>

                  <div className="flex items-end justify-between mb-6">
                    <h3 className="text-4xl sm:text-5xl font-semibold text-emerald-400">
                      41.9%
                    </h3>

                    <span className="text-gray-500 text-sm">
                      meetings booked
                    </span>
                  </div>

                  <div className="border-t border-white/10 pt-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-sm">
                      SM
                    </div>

                    <div>
                      <p className="text-sm">Sarah M.</p>

                      <p className="text-xs text-gray-500">
                        Head of Marketing, Financial Services
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-4 flex justify-center">
                <a href="https://calendly.com/shiva-vitalhawks/15min" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 transition">Would it be a bad idea to see if this could work for you?</a>

                <Popupform isOpen={open} onClose={() => setOpen(false)} />
              </div>
            </div>
          </section>
        </div>
      </section>

      <section className="bg-[#050507] text-white px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14">
        <div className="max-w-7xl mx-auto">
          {/* Header */}

          <div className="mb-6 lg:mb-10">
            <p className="text-sm tracking-[0.2em] text-purple-400 uppercase mb-3">
              Case Studies
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-4xl sm:text-5xl font-semibold mb-3">
              Real outcomes from our clients
            </h2>

            <p className="text-gray-400 max-w-xl">
              Both teams had a good offer and the wrong people on their list.
              Does that sound familiar?
            </p>
          </div>

          {/* Cards */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:p-6">
            {/* Card 1 */}

            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-4 sm:p-6 backdrop-blur-xl">
              <p className="text-xs text-gray-500 tracking-widest mb-4">
                CASE STUDY 01
              </p>

              <h3 className="text-xl font-semibold mb-3 leading-snug">
                How a B2B founder cut through the noise and reached the C-suite
                in 24 hours
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mb-5">
                A mid-sized B2B services founder was burning time on generic
                outreach with no access to real decision-makers. VitalHawks
                built a targeted list of CFOs, CIOs, and HR leads — delivered in
                24 hours.
              </p>

              {/* Stats */}

              <div className="flex flex-wrap gap-3 mb-5">
                <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-lg font-semibold text-purple-300">50%</p>

                  <p className="text-xs text-gray-500">Response rate lift</p>
                </div>

                <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-lg font-semibold text-purple-300">30%</p>

                  <p className="text-xs text-gray-500">Pipeline growth</p>
                </div>

                <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-lg font-semibold text-purple-300">24h</p>

                  <p className="text-xs text-gray-500">List delivered</p>
                </div>
              </div>

              <a href="https://calendly.com/shiva-vitalhawks/15min" target="_blank" rel="noopener noreferrer" className="text-sm px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 transition text-gray-300">In a similar spot? Let's talk</a>
            </div>

            {/* Card 2 */}

            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-4 sm:p-6 backdrop-blur-xl">
              <p className="text-xs text-gray-500 tracking-widest mb-4">
                CASE STUDY 02
              </p>

              <h3 className="text-xl font-semibold mb-3 leading-snug">
                The CFO list that paid for itself 8.4 times over
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mb-5">
                The Head of Marketing at a financial services company needed
                exact CFO and co-founder contacts to fuel a high-stakes outbound
                campaign. VitalHawks delivered a verified list within 48 hours.
              </p>

              {/* Stats */}

              <div className="flex flex-wrap gap-3 mb-5">
                <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-lg font-semibold text-purple-300">8.4x</p>

                  <p className="text-xs text-gray-500">Revenue increase</p>
                </div>

                <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-lg font-semibold text-purple-300">48h</p>

                  <p className="text-xs text-gray-500">Turnaround time</p>
                </div>

                <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-lg font-semibold text-purple-300">100%</p>

                  <p className="text-xs text-gray-500">Verified contacts</p>
                </div>
              </div>

              <a href="https://calendly.com/shiva-vitalhawks/15min" target="_blank" rel="noopener noreferrer" className="text-sm px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 transition text-gray-300">Is this where your team is stuck?</a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#050507] px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#0b0b12] to-[#0a0a10] p-4 sm:p-6 md:p-5 sm:p-5 sm:p-4 sm:p-6 lg:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:p-6 overflow-hidden">
            {/* Glow */}

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(120,80,255,0.12),transparent_60%)]"></div>

            {/* LEFT */}

            <div className="relative z-10 max-w-xl">
              <h2 className="text-2xl md:text-4xl font-light text-gray-200 leading-tight">
                What would change if your reps only called the right people?
              </h2>

              <p className="mt-2 text-gray-400 text-base leading-relaxed">
                Book a call. You tell us who you sell to and what's getting
                in the way, and we'll tell you honestly whether we can help.
              </p>
            </div>

            {/* RIGHT */}

            <div className="relative z-10 mt-4 flex justify-center">
              <a href="https://calendly.com/shiva-vitalhawks/15min" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition">Would it hurt to find out?</a>
            </div>
          </div>

          {/* MODAL (keep OUTSIDE button area) */}

          <Popupform isOpen={open} onClose={() => setOpen(false)} />
        </div>
      </section>

      {/* FAQ + key pages */}
      <section className="bg-[#050507] text-white border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl md:text-3xl font-light text-gray-200 mb-6">
            Common questions
          </h2>
          <div className="divide-y divide-white/10 border-t border-white/10">
            {HOME_FAQS.map((f) => (
              <details key={f.q} className="py-4">
                <summary className="cursor-pointer text-base text-gray-200 list-none">
                  {f.q}
                </summary>
                <p className="mt-3 text-sm text-gray-400 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_FAQ_SCHEMA) }}
          />

          <p className="mt-12 text-xs tracking-[0.2em] text-purple-400 uppercase mb-4">
            Popular pages
          </p>
          <div className="flex flex-wrap gap-2">
            {KEY_LINKS.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                className="px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs text-gray-300 hover:text-white hover:border-purple-500/40 transition"
              >
                {l.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
