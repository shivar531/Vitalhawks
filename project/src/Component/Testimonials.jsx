import React from "react";
import { Link } from "react-router-dom";
import useSeo from "../utils/useSeo";

import logoFinfinity from "./photos/Finfinitylogo.png";
import logoDronacharya from "./photos/Dronacharyalogo.png";
import logoRedington from "./photos/redingtonlogo.png";
import logoHindustan from "./photos/Hindustanlogo.png";
import anton from "./photos/anton1.png";
import returnofidea from "./photos/returnofidea.jpg";
import jiffy from "./photos/jiffy.png";
import logoJio from "./photos/jiologo.png";
import logoMoneyview from "./photos/moneyviewlogo.png";
import logoGallabox from "./photos/gallaboxlogo.png";
import logoCordiso from "./photos/cordisologo.png";
import logoPre6 from "./photos/pre6logo.png";
import logoVirtuBox from "./photos/virtuboxlogo.png";
import logoCloudCache from "./photos/cloudcachelogo.png";
import logoProkraya from "./photos/prokrayalogo.png";

const clientLogos = [
  { name: "Anton Paar", img: anton },
  { name: "Hindustan Times", img: logoHindustan },
  { name: "Finfinity", img: logoFinfinity },
  { name: "Dronacharya College", img: logoDronacharya },
  { name: "Return of Idea", img: returnofidea },
  { name: "Jify", img: jiffy },
  { name: "Jio", img: logoJio },
  { name: "Redington", img: logoRedington },
  { name: "Moneyview", img: logoMoneyview },
  { name: "Gallabox", img: logoGallabox },
  { name: "Cordiso", img: logoCordiso },
  { name: "Pre6", img: logoPre6 },
  { name: "VirtuBox", img: logoVirtuBox },
  { name: "CloudCache Consulting", img: logoCloudCache },
  { name: "Prokraya", img: logoProkraya },
];

const testimonials = [
  {
    quote:
      "One of the biggest problems we had was that our salespeople were spending a significant part of their day researching prospects instead of speaking with them. VitalHawks gave us a ready-to-use list of relevant companies and decision-makers, which meant our team could start prospecting instead of spending hours building the list.",
    role: "Business Development Head",
    company: "B2B Financial Services",
    initials: "BD",
  },
  {
    quote:
      "We didn't need another huge database with thousands of random contacts. We had very specific requirements around industry, company size, location and job roles. VitalHawks built the database around our criteria, so the list was much closer to the companies and people we actually wanted to target.",
    role: "Marketing Head",
    company: "SaaS Company",
    initials: "MH",
  },
  {
    quote:
      "The biggest value for us was the time we got back. Instead of spending hours finding companies, researching contacts and putting lists together, our team could start with prospects already organized around our target market. That allowed our salespeople to spend more of their day actually selling.",
    role: "Marketing Director",
    company: "",
    initials: "MD",
  },
];

// Moved here from the old /Client page when it was merged into /testimonials.
const shortQuotes = [
  {
    quote:
      "Moving prospect research off our SDR team is one of the best things we've done. Our team of 6 to 7 SDRs used to book 60 demos. Now they book 104.",
    by: "Sales Head, IT company",
  },
  {
    quote:
      "We needed founder, co-founder and CFO contacts, and we loved the accuracy of VitalHawks' data. Around 94% of the contacts were accurate, which is pretty solid.",
    by: "Marketing Head",
  },
  {
    quote:
      "Paying for two separate subscriptions, one for emails and another for mobile numbers, was a pain. With VitalHawks we get both in one place, and my team and I can breathe easier.",
    by: "Founder, small real estate company",
  },
  {
    quote:
      "In all the noise around AI, a decent service like VitalHawks stands out when we need the most accurate data on a very specific target.",
    by: "Tech founder",
  },
];

export default function Testimonials() {
  useSeo({
    title: "Clients & Testimonials | VitalHawks",
    description:
      "The B2B teams that use VitalHawks and what they say about the data: human-verified direct mobiles and work emails, built to their exact target.",
    path: "/testimonials",
  });

  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase">
          Clients &amp; testimonials
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          Who we work with,
          <br />
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
            and what they say.
          </span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          Have you bought a list before that looked great in the sample and
          fell apart on the first day of calling? So had most of the teams
          below, before they tried us.
        </p>

        <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-base leading-relaxed">
          Our clients buy custom, human-verified B2B lead lists with a direct
          mobile number and work email for each decision-maker, at ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. Most start with 10 free leads to check
          the data for themselves.
        </p>

        <div className="mt-6">
          <Link
            to="/SampleList"
            className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition"
          >
            Get 10 free verified leads
          </Link>
        </div>
      </section>

      {/* Featured testimonial */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="rounded-2xl border border-purple-500/20 bg-gradient-to-b from-purple-500/10 to-white/[0.02] p-6 sm:p-10 backdrop-blur-xl">
          <div className="text-purple-500 text-4xl mb-6 leading-none">“</div>

          <p className="text-lg sm:text-xl text-gray-200 leading-relaxed mb-8">
            I just wanted to point out that your database is exceptionally
            good. What impresses us the most is how easily you understood our
            requirements from day one and delivered a crystal-clear, highly
            relevant database. Thank you for your excellent work and attention
            to detail. We truly appreciate it!
          </p>

          <div className="border-t border-white/10 pt-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-full bg-purple-500/20 flex items-center justify-center text-sm shrink-0">
              BD
            </div>
            <div>
              <p className="text-sm text-gray-200">Business Development Head</p>
              <p className="text-xs text-gray-500">
                Client since 2025
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* More testimonials */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 flex flex-col"
            >
              <div className="text-purple-500 text-3xl mb-4 leading-none">“</div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6 flex-1">
                {t.quote}
              </p>
              <div className="border-t border-white/10 pt-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-purple-500/20 flex items-center justify-center text-xs shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm text-gray-200">{t.role}</p>
                  {t.company && (
                    <p className="text-xs text-gray-500">{t.company}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Short quotes (from the old Clients page) */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {shortQuotes.map((t) => (
            <figure
              key={t.by}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 flex flex-col justify-between"
            >
              <blockquote className="text-lg text-gray-200 leading-relaxed">
                <span className="text-purple-400 text-3xl leading-none mr-1">&ldquo;</span>
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 text-sm text-gray-400">{t.by}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Why they stay */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why teams keep coming back
          </h2>
          <p className="text-gray-400 max-w-2xl mb-10">
            Most contact data is a one-time purchase people regret. Our clients
            return project after project, and some have been with us for over a
            year. Here is what they tell us keeps them coming back.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6">
              <p className="text-xl font-semibold text-purple-300 mb-2">
                We get the brief
              </p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Tell us your ICP once. We build to it — roles, industry, company
                size, geography — without a dozen rounds of clarification.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6">
              <p className="text-xl font-semibold text-purple-300 mb-2">
                Human-verified
              </p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Built on our own research platform and checked by our team
                before delivery. Not a database export.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6">
              <p className="text-xl font-semibold text-purple-300 mb-2">
                2,000 a day
              </p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Send your brief today and get up to 2,000 fresh contacts a day: 1,000 leads within a day, 10,000 in about 5 days. Researched fresh for your order.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6">
              <p className="text-xl font-semibold text-purple-300 mb-2">
                100% accuracy guarantee
              </p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Every wrong number is replaced free within 48 hours. In writing, on every order.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Logos */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-3">
            Teams that use VitalHawks
          </h2>
          <p className="text-gray-400 max-w-2xl mb-8">
            Telecom, media, finance, real estate, SaaS, scientific instruments
            and education: 7+ industries, all backed by our 100% accuracy guarantee.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {clientLogos.map((c) => (
              <div
                key={c.name}
                className="flex items-center justify-center h-20 rounded-xl px-4 py-3 bg-white/95 border border-white/10 opacity-80 hover:opacity-100 transition duration-300"
              >
                {c.img ? (
                  <img
                    src={c.img}
                    alt={c.name}
                    loading="lazy"
                    className="max-h-10 max-w-full w-auto object-contain"
                  />
                ) : (
                  <span className="text-base sm:text-lg font-semibold text-gray-800 text-center leading-tight">
                    {c.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Review CTA */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-3">
            Worked with us?
          </h2>
          <p className="text-gray-400 mb-6 max-w-xl mx-auto">
            Would you be against leaving a short review? It takes about a
            minute and helps other teams decide.
          </p>
          <a
            href="https://g.page/r/CVNRP8ShhShwEBM/review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 rounded-lg border border-purple-500/30 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 transition text-sm"
          >
            Leave a Google review
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#0b0b12] to-[#0a0a10] p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(120,80,255,0.12),transparent_60%)]"></div>
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl font-light text-gray-200 leading-tight">
              Would it be a bad idea to check 10 leads before you decide?
            </h2>
            <p className="mt-2 text-gray-400 text-base leading-relaxed">
              Tell us your target and get 10 free verified leads. Call them,
              verify them, and judge the data for yourself.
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
