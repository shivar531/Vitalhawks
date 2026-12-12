import React from "react";
import useSeo from "../utils/useSeo";

// Lead generation: we help the client get, and get ready for, the first call with a potential customer.
// No price on the page: every engagement is quoted after a call.
const CALL_URL = "https://calendly.com/shiva-vitalhawks/15min";

const questions = [
  "Is your team spending more time chasing a first conversation than actually having one?",
  "When a first call does happen, is it with someone who can really say yes?",
  "How many potential customers who would be a great fit never heard from you this quarter?",
];

const help = [
  {
    title: "We open the door",
    text: "We start the conversation with your potential customer and help them agree to a first call with your team.",
  },
  {
    title: "We get you ready for it",
    text: "Before the call, you know why they said yes and what they want to talk about, so it starts as a real conversation.",
  },
  {
    title: "We make sure it happens",
    text: "If they need to move the time, we handle it, so the first call still takes place.",
  },
];

const faqs = [
  {
    q: "What exactly do you help with?",
    a: "The first call with your potential customer: getting it on your calendar and making sure your team walks in ready. Your team takes it from there.",
  },
  {
    q: "Is this right for us?",
    a: "If your team does well once it is talking to the right person, but those first conversations are hard to come by, it probably is. A short call will tell us both.",
  },
  {
    q: "How is it priced?",
    a: "We would rather understand your situation first, so we share pricing after a short call.",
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
    title: "B2B Lead Generation: First Calls With Your Potential Customers | VitalHawks",
    description:
      "Getting the first call is the hardest part of B2B sales. VitalHawks helps you get that first call with your potential customer, and helps your team walk in ready.",
    path: "/lead-generation",
  });

  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-12 text-center">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase">Lead generation</p>
        <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">
          What if the first call with your next customer{" "}
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">was already on your calendar?</span>
        </h1>
        <p className="mt-6 text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
          Most teams don't struggle to close. They struggle to get that first call with the right person. That is the
          one part we help with.
        </p>
        <div className="mt-8">
          <a href={CALL_URL} target="_blank" rel="noopener noreferrer" className={ctaClass}>
            Book a call
          </a>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-8">Does this sound familiar?</h2>
          <ul className="space-y-4">
            {questions.map((q) => (
              <li key={q} className="flex gap-3 text-gray-300 text-lg leading-relaxed">
                <span className="text-purple-400">?</span>
                <span>{q}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-gray-400 leading-relaxed">
            Every week without those first calls, the pipeline gets a little thinner. Your best people end up chasing
            conversations instead of selling, and the customer you wanted signs with whoever reached them first.
          </p>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-3">How we help with that first call</h2>
          <p className="text-gray-400 mb-8">Your team closes. We help you get to the table.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {help.map((h) => (
              <div key={h.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="font-semibold mb-2 text-purple-300">{h.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{h.text}</p>
              </div>
            ))}
          </div>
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
            <p className="text-gray-300 mb-5">
              Where would your pipeline be if the first call was the easy part? Let's talk about it.
            </p>
            <a href={CALL_URL} target="_blank" rel="noopener noreferrer" className={ctaClass}>
              Book a call
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
