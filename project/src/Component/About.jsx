import React from "react";
import { Link } from "react-router-dom";
import useSeo from "../utils/useSeo";

export default function About() {
  useSeo({
    title: "About VitalHawks | Founded by Shiva Rathi, Gurugram",
    description:
      "Why Shiva Rathi started VitalHawks in Gurugram: human-verified direct mobile numbers and work emails of decision-makers for sales teams in India, the US, UK and UAE.",
    path: "/about",
  });

  const reasons = [
    {
      title: "Direct mobiles first",
      desc: "Every list is built around the direct mobile numbers of decision-makers, with verified work emails alongside.",
    },
    {
      title: "Human-verified",
      desc: "Each contact is researched fresh and human-verified before delivery, backed by a 100% accuracy guarantee: every wrong number replaced free.",
    },
    {
      title: "Simple pricing",
      desc: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. No seats, credits or annual contract.",
    },
    {
      title: "Built to your ICP",
      desc: "Industry, job titles, company size and location set by you, for teams in India, the US, UK and UAE.",
    },
  ];

  return (
    <div className="w-full bg-page text-ink">
      {/* Hero / Header */}
      <section className="on-plum bg-plum">

        <div className="wrap pt-32 sm:pt-40 pb-20 sm:pb-24">
          <h1
            className="text-4xl sm:text-6xl mb-8"
          >
            About VitalHawks
          </h1>
          <p
            className="text-lg sm:text-xl max-w-3xl leading-relaxed text-soft"
          >
            How much of your sales team's week goes into finding people to
            call, instead of calling them? VitalHawks builds custom B2B
            prospect lists around human-verified direct mobile numbers of
            decision-makers, with work emails alongside, for sales teams in India, the
            US, UK and UAE. You can test 10 free verified leads for your own
            segment before you pay anything.
          </p>
        </div>
      </section>

      {/* Our Story & Vision */}
      <section className="wrap py-20 sm:py-28 grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <h2
          className="text-3xl sm:text-5xl"
        >
          Why I started VitalHawks
        </h2>
        <p
          className="text-lg text-soft leading-relaxed max-w-[38em]"
        >
          I started VitalHawks after years around B2B contact data, watching
          good sales teams dial numbers that went nowhere and send to emails
          marked &quot;verified&quot; that still bounced. Their reps and domains
          paid the price, not the data vendor. That is why every mobile number
          and email on our lists is human-verified before it reaches you.
          <br />
          <br />
          If your reps spend their mornings researching prospects instead of
          talking to them, that time is gone for good. Our job is to take the
          research off their desk, so the hours go into conversations.
          <br />
          <br />
          <span className="text-base text-mute">
            Shiva Rathi, founder. VitalHawks is based in Gurugram, Haryana,
            India.
          </span>
        </p>
      </section>

      {/* Why We Exist */}
      <section className="bg-surface py-20 sm:py-28">
        <h2
          className="wrap text-3xl sm:text-5xl mb-12"
        >
          What you can expect from us
        </h2>
        <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <div
              key={i}
              className="border-t-2 border-ink pt-5"
            >
              <h3 className="text-xl font-semibold text-ink mb-2">
                {reason.title}
              </h3>
              <p className="text-soft leading-relaxed">{reason.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Promise */}
      <section className="wrap py-20 sm:py-28 grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <h2
          className="text-3xl sm:text-5xl"
        >
          What we won't do
        </h2>
        <p
          className="text-lg text-soft leading-relaxed max-w-[38em]"
        >
          We won't ask you to take our word for the data. Tell us who you want
          to reach, check 10 free leads with your own phone, verifier and
          LinkedIn, and decide for yourself whether the list is worth paying
          for.
        </p>
      </section>

      {/* Connect With Us */}
      <section className="on-plum bg-plum">

        <div className="wrap py-20 sm:py-28">
          <h2
            className="text-3xl sm:text-5xl max-w-[20ch] mb-6"
          >
            Would it be a bad idea to test it on your own market?
          </h2>
          <p
            className="text-lg mb-8 max-w-2xl text-soft leading-relaxed"
          >
            Send us the roles, industry and country you sell into. We build 10
            verified leads to that brief for free, and you judge them
            yourself.
          </p>
          <Link
            to="/SampleList"
            className="btn"
          >
            Get 10 free verified leads
          </Link>
        </div>
      </section>
    </div>
  );
}