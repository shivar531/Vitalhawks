import React from "react";
import useSeo from "../utils/useSeo";
import { motion } from "framer-motion";

// Client logos
import logoFinfinity from "./photos/Finfinitylogo.webp";
import logoDronacharya from "./photos/Dronacharyalogo.webp";
import logoRedington from "./photos/redingtonlogo.webp";
import logoHindustan from "./photos/hindustan-trim.webp";
import anton from "./photos/anton-clean.webp";
import returnofidea from "./photos/returnofidea.webp";
import jiffy from "./photos/jiffy.webp";
import logoJio from "./photos/jiologo.webp";
import logoMoneyview from "./photos/moneyviewlogo.webp";
import logoGallabox from "./photos/gallaboxlogo.webp";
import logoCordiso from "./photos/cordisologo.webp";
import logoPre6 from "./photos/pre6logo.webp";
import logoCloudCache from "./photos/cloudcachelogo.webp";
import logoProkraya from "./photos/prokrayalogo.webp";
import trident from "./photos/tridentlogo.webp";
import authbridge from "./photos/authbridgelogo.webp";
import adwebtech from "./photos/adwebtechlogo.webp";

export default function Clients() {
  useSeo({
    title: "Our Clients | B2B Teams We Work With | VitalHawks",
    description:
      "B2B revenue teams across scientific instruments, media, finance and education build their pipeline on VitalHawks verified contact data.",
    path: "/Client",
  });

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08, duration: 0.6, ease: "easeOut" },
    }),
  };

  // Every client shows its own logo; a name shows only if a logo is missing.
  const clients = [
    { name: "Jio", logo: logoJio },
    { name: "Hindustan Times", logo: logoHindustan },
    { name: "Anton Paar", logo: anton },
    { name: "Redington", logo: logoRedington },
    { name: "Moneyview", logo: logoMoneyview },
    { name: "Gallabox", logo: logoGallabox },
    { name: "Cordiso", logo: logoCordiso },
    { name: "Pre6", logo: logoPre6 },
    { name: "CloudCache Consulting", logo: logoCloudCache },
    { name: "Prokraya", logo: logoProkraya },
    { name: "Finfinity", logo: logoFinfinity },
    { name: "Dronacharya College", logo: logoDronacharya },
    { name: "Return of Idea", logo: returnofidea },
    { name: "Jify", logo: jiffy },
    { name: "Trident Techlabs", img: trident },
    { name: "AuthBridge", img: authbridge },
    { name: "AdwebTech", img: adwebtech },
  ];

  return (
    <div className="relative bg-page text-ink overflow-hidden">
      {/* Background Glow */}

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <motion.p
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="text-sm text-accent mb-4 "
        >
          Our Clients
        </motion.p>

        <motion.h1
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          custom={2}
          className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight"
        >
          Trusted by teams that
          <br />
          <span className="">
            close.
          </span>
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          custom={3}
          className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed"
        >
          From telecom and media to finance, real estate, SaaS, scientific
          instruments and education, revenue teams across industries build
          their pipeline on VitalHawks data.
        </motion.p>
      </section>

      {/* Logo Grid */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {clients.map((client, i) => (
            <motion.div
              key={client.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              custom={i}
              className="rounded-2xl border border-white/10 bg-white/95 p-5 flex flex-col items-center justify-center text-center
              opacity-90 hover:opacity-100 hover:border-purple-400/40 transition duration-300"
            >
              <div className="h-16 flex items-center justify-center">
                {client.logo ? (
                  <img
                    src={client.logo}
                    alt={client.name}
                    loading="lazy"
                    className="max-h-12 max-w-[140px] w-auto object-contain"
                  />
                ) : (
                  <span className="text-xl sm:text-2xl font-semibold text-ink tracking-tight">
                    {client.name}
                  </span>
                )}
              </div>
              {client.logo && (
                <p className="mt-3 text-sm font-medium text-ink">
                  {client.name}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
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
          ].map((t, i) => (
            <motion.figure
              key={t.by}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              custom={i}
              className="rounded-2xl border border-line bg-surface p-6 sm:p-8 flex flex-col justify-between"
            >
              <blockquote className="text-lg text-ink leading-relaxed">
                <span className="text-accent text-3xl leading-none mr-1">&ldquo;</span>
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 text-sm text-soft">{t.by}</figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div>
            <h2 className="text-4xl font-semibold">
              7<span className="text-accent">+</span>
            </h2>
            <p className="text-mute mt-2 text-sm">Industries served</p>
          </div>
          <div>
            <h2 className="text-4xl font-semibold">
              100<span className="text-accent">%</span>
            </h2>
            <p className="text-mute mt-2 text-sm">Accuracy guarantee</p>
          </div>
          <div>
            <h2 className="text-4xl font-semibold">2,000</h2>
            <p className="text-mute mt-2 text-sm">Fresh contacts delivered a day</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-line on-plum bg-plum p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">

          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">
              Become our next client.
            </h2>
            <p className="mt-2 text-soft text-base leading-relaxed">
              Verified decision-maker data and backend research support —
              built around your exact ICP.
            </p>
          </div>

          <div className="relative z-10 mt-2 md:mt-0 shrink-0">
            <a
              href="/Contact"
              className="inline-block px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
            >
              Supercharge your sales →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
