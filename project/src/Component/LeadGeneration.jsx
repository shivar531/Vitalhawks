import React from "react";
import useSeo from "../utils/useSeo";

// Lead generation: we start the conversation and set up the first call with the client's team.
// No price on the page: every engagement is quoted after a call.
const CALL_URL = "https://calendly.com/shiva-vitalhawks/15min";

const signs = [
  "Your team is good once they are in the room, but getting into the room takes up most of their week.",
  "Messages go out, and the replies that come back are polite, slow or not there at all.",
  "The few first calls that do happen are with people who cannot actually say yes.",
];

const help = [
  {
    title: "We start the conversation",
    text: "We reach out to your potential customers on your behalf, in a tone that sounds like your company, not a script.",
  },
  {
    title: "We check it is worth your time",
    text: "Before anything reaches your calendar, we make sure there is a real need and someone who can make the decision.",
  },
  {
    title: "We set up the first call with your team",
    text: "When they are ready to talk, we book the call with your team and tell you what they want to discuss.",
  },
];

const steps = [
  { title: "A short call", text: "We ask about your customers, your offer and what a good first call looks like for you." },
  { title: "We start reaching out", text: "Once we agree on who to talk to and what to say, we begin." },
  { title: "First calls with your team", text: "Your team shows up to calls with people who want to talk, and we keep you updated along the way." },
];

const faqs = [
  {
    q: "What does VitalHawks do in lead generation?",
    a: "We start conversations with your potential customers and set up the first call with your team. From that call on, your team leads.",
  },
  {
    q: "How do we know if this is right for us?",
    a: "Ask yourself one thing: if your team had more first calls with the right people, would revenue follow? If the answer is yes, it is worth a short conversation.",
  },
  {
    q: "How is it priced?",
    a: "It depends on your market and goals, so we share pricing after a short call.",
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
    title: "B2B Lead Generation: We Set Up Your First Call | VitalHawks",
    description:
      "VitalHawks does B2B lead generation: we start conversations with your potential customers and set up the first call with your team.",
    path: "/lead-generation",
  });

  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-12 text-center">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase">Lead generation</p>
        <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">
          Is getting the first call{" "}
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">harder than closing the deal?</span>
        </h1>
        <p className="mt-6 text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
          We do lead generation for B2B teams. We start the conversation with your potential customers and set up the
          first call with your team, so your people can spend their time doing what they do best: closing.
        </p>
        <div className="mt-8">
          <a href={CALL_URL} target="_blank" rel="noopener noreferrer" className={ctaClass}>
            Book a call
          </a>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-8">Does any of this sound familiar?</h2>
          <ul className="space-y-4">
            {signs.map((q) => (
              <li key={q} className="flex gap-3 text-gray-300 text-lg leading-relaxed">
                <span className="text-purple-400">•</span>
                <span>{q}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-gray-400 leading-relaxed">
            It probably feels like your pipeline depends on luck more than it should. And every week without new first
            calls is a week someone else may be getting them instead.
          </p>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-3">What we do</h2>
          <p className="text-gray-400 mb-8">We do lead generation, and our job ends where yours begins: at the first call.</p>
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
            <p className="text-gray-300 mb-5">
              Would it be a bad idea to spend 15 minutes finding out whether we can get your team more first calls with
              the right people?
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
