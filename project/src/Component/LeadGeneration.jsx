import React from "react";
import useSeo from "../utils/useSeo";

// Premium, done-for-you lead generation for high-ticket B2B sellers.
// No price on the page: every engagement is quoted after a call.
const CALL_URL = "https://calendly.com/shiva-vitalhawks/15min";

const offers = [
  {
    title: "Find the right buyers",
    text: "We research the companies and decision-makers who can actually sign your deal, built by hand to your ideal customer, with verified direct mobile numbers and work emails.",
  },
  {
    title: "Reach out and qualify",
    text: "We contact them on your behalf, understand their need, budget and timeline, and keep only the prospects who are a real fit for what you sell.",
  },
  {
    title: "Book meetings with your team",
    text: "Qualified prospects land on a call with your team, with notes on who they are and what they need, so your team spends its time closing.",
  },
];

const steps = [
  { title: "Book a call", text: "Tell us what you sell, your typical deal value and who buys it." },
  { title: "We check the fit", text: "If your deals meet our minimum and we are confident we can reach your buyers, we agree a plan and terms with you." },
  { title: "We run it for you", text: "Research, outreach, qualification and meetings on your team's calendar, with regular updates on how it is going." },
];

const faqs = [
  {
    q: "Who is this lead generation service for?",
    a: "Companies selling high-ticket B2B products or services, with a minimum deal value of ₹1 crore. If your typical deal is below that, you do not qualify for this service.",
  },
  {
    q: "How is it priced?",
    a: "Lead generation is a paid engagement only, quoted for each client after a call, based on your market and targets. We do not publish pricing for it.",
  },
  {
    q: "Why do you take on so few clients?",
    a: "Each engagement needs deep research and careful outreach to senior buyers, so we keep the number of clients small and give each one our full attention.",
  },
  {
    q: "How is this different from your database service?",
    a: "Our database service gives your team verified contacts to work themselves. Lead generation is done for you: we do the outreach and hand your team qualified meetings.",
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

const ctaClass =
  "inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition";

export default function LeadGeneration() {
  useSeo({
    title: "B2B Lead Generation for High-Ticket Sellers | VitalHawks",
    description:
      "Done-for-you lead generation for companies selling high-ticket B2B products and services, minimum deal value ₹1 crore. We find, qualify and book meetings with your buyers.",
    path: "/lead-generation",
  });

  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-12 text-center">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase">Lead generation</p>
        <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">
          Qualified meetings{" "}
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">for high-ticket sellers</span>
        </h1>
        <p className="mt-6 text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
          We find the decision-makers who can buy what you sell, reach out to them, qualify them and bring them onto a
          call with your team. It is a done-for-you, paid engagement, and we take on only a few clients at a time.
        </p>
        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-purple-500/30 bg-purple-500/10 px-5 py-4 text-left">
          <p className="text-xs tracking-[0.2em] text-purple-300 uppercase mb-2">Who we work with</p>
          <p className="text-gray-200 leading-relaxed">
            We only work with companies selling high-ticket products or services, with a minimum deal value of
            ₹1 crore. If your typical deal is below that, you do not qualify for this service.
          </p>
        </div>
        <div className="mt-8">
          <a href={CALL_URL} target="_blank" rel="noopener noreferrer" className={ctaClass}>
            Book a call
          </a>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-8">What we do for you</h2>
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
          <div className="mt-10 text-center">
            <p className="text-gray-300 mb-5">Selling deals of ₹1 crore or more? Let's see if we're a fit.</p>
            <a href={CALL_URL} target="_blank" rel="noopener noreferrer" className={ctaClass}>
              Book a call
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
