import React from "react";
import { Link } from "react-router-dom";
import useSeo from "../utils/useSeo";

// Creative services page. Client names are deliberately not shown.
const offers = [
  {
    title: "CRM & ABM infographics",
    text: "On-brand infographic images that explain your products, offers and industry topics in one image, made for email, WhatsApp, newsletter and account-based marketing campaigns.",
  },
  {
    title: "Monthly creative batches",
    text: "A steady batch of creatives every month, so your CRM and ABM calendar never runs short. Bulk orders of hundreds of creatives are fine too.",
  },
  {
    title: "Seasonal campaign sets",
    text: "Complete creative sets for a season, festival or launch, designed as one series so every post in the campaign looks like it belongs together.",
  },
];

const steps = [
  { title: "Share your brief", text: "Tell us the product, the message, the audience and where the creatives will run. Send your brand guidelines, logo and any reference designs." },
  { title: "We design", text: "Our team designs the first creatives to your brand colours, fonts and tone, and shares them with you for feedback." },
  { title: "Review and deliver", text: "You review, we make the changes, and you get final files ready to post, in the sizes and formats you need." },
];

const faqs = [
  {
    q: "What creative work does VitalHawks do?",
    a: "We design CRM and ABM creatives: infographic images for email, WhatsApp and account-based marketing campaigns, monthly creative batches and seasonal campaign sets, made to your brand guidelines and delivered ready to use.",
  },
  {
    q: "Can you handle large volumes?",
    a: "Yes. We take on single creatives and bulk orders of hundreds of creatives for a campaign, delivered in batches so your team can start posting early.",
  },
  {
    q: "How is creative work priced?",
    a: "Per creative, with revisions included. Share your brief and volume and we will send a quote.",
  },
  {
    q: "Do you follow our brand guidelines?",
    a: "Yes. Every creative uses your colours, fonts, logo rules and tone of voice. If you do not have written guidelines, we work from your existing website and posts.",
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

export default function CreativeServices() {
  useSeo({
    title: "CRM & ABM Creatives | Infographic Images for Campaigns | VitalHawks",
    description:
      "VitalHawks designs CRM and ABM creatives: on-brand infographic images for email, WhatsApp and account-based marketing campaigns, in monthly batches or bulk.",
    path: "/creative-services",
  });

  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-12 text-center">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase">Creative services</p>
        <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">
          Is your campaign calendar{" "}
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">waiting on design?</span>
        </h1>
        <p className="mt-6 text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
          It sounds like the campaigns are planned and the creatives are what's holding them up. Besides prospect data,
          our team designs CRM and account-based marketing creatives: infographic images for email, WhatsApp and
          newsletter campaigns, monthly batches and seasonal campaign sets. We produce monthly creative batches for the
          marketing team of a leading Indian insurance platform. Everything is made to your brand guidelines and
          delivered ready to post, whether you need ten creatives or a few hundred.
        </p>
        <div className="mt-8">
          <Link to="/Contact" className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition">
            Send one brief and judge for yourself
          </Link>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-8">What we design</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offers.map((o) => (
              <div key={o.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="font-semibold mb-2 text-purple-300">{o.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-8">How it works</h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="font-semibold mb-2 text-purple-300">{i + 1}. {s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-8">Common questions</h2>
          <div className="space-y-6">
            {faqs.map((f) => (
              <div key={f.q} className="border-b border-white/10 pb-5">
                <h3 className="text-lg mb-2">{f.q}</h3>
                <p className="text-gray-400 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-400 mt-8">
            Planning a campaign and not sure your team has the design hands for it?{" "}
            <Link to="/Contact" className="text-purple-300 underline">Send us your brief</Link>, and we'll tell you honestly what it would take.
          </p>
        </div>
      </section>
    </div>
  );
}
