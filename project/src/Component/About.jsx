import React from "react";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import useSeo from "../utils/useSeo";

export default function About() {
  useSeo({
    title: "About VitalHawks | Founded by Shiva Rathi, Gurugram",
    description:
      "Why Shiva Rathi started VitalHawks in Gurugram: human-verified direct mobile numbers and work emails of decision-makers for sales teams in the US, UK and UAE.",
    path: "/about",
  });

  const fadeIn = {
    hidden: { opacity: 0, y: 50 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.9, ease: "easeOut" },
    }),
  };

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
      desc: "Industry, job titles, company size and location set by you, for teams in the US, UK and UAE.",
    },
  ];

  return (
    <div className="w-full bg-[#f9fafb] text-gray-800">
      {/* Hero / Header */}
      <section className="relative w-full min-h-[55vh] sm:min-h-[60vh] lg:min-h-[70vh] flex items-center justify-center text-center overflow-hidden bg-gradient-to-br from-[#0e2338] via-[#152c46] to-[#1c3c59] text-white">
        {/* abstract blurred circles */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-green-400/30 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-56 h-56 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-blue-500/20 blur-3xl rounded-full"></div>

        <div className="relative z-10 px-4 sm:px-4 sm:px-6 md:px-10 lg:px-12 lg:px-16">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 bg-gradient-to-r from-green-400 to-blue-400 text-transparent bg-clip-text"
          >
            About VitalHawks
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-base sm:text-xl md:text-2xl max-w-3xl mx-auto opacity-90"
          >
            How much of your sales team's week goes into finding people to
            call, instead of calling them? VitalHawks builds custom B2B
            prospect lists around human-verified direct mobile numbers of
            decision-makers, with work emails alongside, for sales teams in the
            US, UK and UAE. You can test 10 free verified leads for your own
            segment before you pay anything.
          </motion.p>
        </div>
      </section>

      {/* Our Story & Vision */}
      <section className="max-w-5xl mx-auto py-20 px-4 sm:px-6 md:px-10 lg:px-12 text-center">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 text-[#0e2338]"
        >
          Why I started VitalHawks
        </motion.h2>
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto"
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
          <span className="text-base text-gray-600">
            Shiva Rathi, founder. VitalHawks is based in Gurugram, Haryana,
            India.
          </span>
        </motion.p>
      </section>

      {/* Why We Exist */}
      <section className="relative bg-gradient-to-b from-white to-gray-100 py-20 px-4 sm:px-6 md:px-10 lg:px-12">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 lg:mb-14 text-[#0e2338]"
        >
          What you can expect from us
        </motion.h2>
        <div className="grid gap-5 sm:p-5 sm:p-4 sm:p-6 lg:p-8 lg:p-10 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              custom={i}
              className="bg-white/70 backdrop-blur-xl shadow-xl rounded-2xl p-5 sm:p-4 sm:p-6 lg:p-8 border border-gray-100 hover:scale-105 transition-transform duration-500"
            >
              <FaCheckCircle className="text-green-500 text-3xl mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {reason.title}
              </h3>
              <p className="text-gray-600 text-sm">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Our Promise */}
      <section className="max-w-6xl mx-auto py-20 px-4 sm:px-6 md:px-10 lg:px-12 text-center">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0e2338] mb-6"
        >
          What we won't do
        </motion.h2>
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed"
        >
          We won't ask you to take our word for the data. Tell us who you want
          to reach, check 10 free leads with your own phone, verifier and
          LinkedIn, and decide for yourself whether the list is worth paying
          for.
        </motion.p>
      </section>

      {/* Connect With Us */}
      <section className="relative bg-gradient-to-r from-[#0e2338] via-[#152c46] to-[#1c3c59] py-24 px-4 sm:px-4 sm:px-6 md:px-10 lg:px-12 lg:px-16 text-white text-center overflow-hidden">
        {/* background accents */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-green-400/20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 sm:w-96 sm:h-96 lg:w-[500px] lg:h-[500px] bg-blue-500/20 blur-3xl rounded-full"></div>

        <div className="relative z-10">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-8"
          >
            Would it be a bad idea to test it on your own market?
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-lg mb-6 lg:mb-10 max-w-2xl mx-auto opacity-90"
          >
            Send us the roles, industry and country you sell into. We build 10
            verified leads to that brief for free, and you judge them
            yourself.
          </motion.p>
          <Link
            to="/SampleList"
            className="inline-block bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold px-10 py-4 rounded-full shadow-2xl transition-all duration-300"
          >
            Get 10 free verified leads →
          </Link>
        </div>
      </section>
    </div>
  );
}