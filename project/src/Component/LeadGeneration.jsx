import React from "react";
import useSeo from "../utils/useSeo";

// Lead generation: we work as the client's SDR team and hand meetings to their AEs.
// No price on the page: every engagement is quoted after a call.
const CALL_URL = "https://calendly.com/shiva-vitalhawks/15min";

const signs = [
  "Your AEs spend half their week prospecting instead of running demos.",
  "Hiring and training SDRs takes months, and many leave before they ramp up.",
  "The demos that do get booked are with people who were never going to buy.",
];

const ourPart = [
  "Pick the right accounts to go after, together with you",
  "Start the conversation with the right people there",
  "Qualify need, timing and who makes the decision",
  "Book the meeting on your AE's calendar",
  "Hand over a short brief: who they are, why they said yes and what they care about",
  "Join the demo to introduce the prospect and make sure they show up",
];

const yourPart = ["Run the demo", "Move the deal forward and close it"];

const steps = [
  { title: "Getting started", text: "We learn your offer, your best customers and what a good demo looks like for your AEs." },
  { title: "We start as your SDRs", text: "Once we agree on the accounts and the message, we start reaching out." },
  { title: "Demos on your AE's calendar", text: "Every meeting comes with a handover brief, and we join the demo to introduce the prospect to your AE." },
];

const faqs = [
  {
    q: "What does VitalHawks do in lead generation?",
    a: "We work as your SDR team. We start conversations, qualify them and book meetings for your AEs, with a handover brief for each one. We join the demo to introduce the prospect, and your AE runs the demo and closes.",
  },
  {
    q: "Why not just hire SDRs?",
    a: "You can. It is worth asking how long it takes to hire, train and ramp one up, and what happens to your pipeline while you wait. We start once we agree the plan, without the hiring.",
  },
  {
    q: "Do you join the demo?",
    a: "Yes. Someone from VitalHawks joins the demo to introduce the prospect to your AE and make sure they show up. From there, your AE runs the demo and closes.",
  },
  {
    q: "How is it priced?",
    a: "It depends on your market and your goals, so we work it out with you before we start.",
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
    title: "Outsourced SDR & B2B Lead Generation | VitalHawks",
    description:
      "VitalHawks works as your SDR team: we start conversations, qualify them and book meetings for your AEs, with a handover brief for each. Your AE runs the demo and closes.",
    path: "/lead-generation",
  });

  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-12 text-center">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase">Lead generation</p>
        <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">
          What if your AEs{" "}
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">only walked into demos?</span>
        </h1>
        <p className="mt-6 text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
          We work as your SDR team. We do everything that comes before the demo: picking the right accounts, starting the
          conversation, qualifying the interest, booking the meeting and making sure the prospect shows up. Your AE runs
          the demo and closes.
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
            It probably feels like your best closers are stuck doing a job that isn't theirs. And every hour they spend
            chasing a first meeting is an hour they are not closing.
          </p>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-3">How we split the work</h2>
          <p className="text-gray-400 mb-8">We do the SDR's job. Your AE does the AE's job.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-purple-500/30 bg-purple-500/10 p-6">
              <h3 className="font-semibold mb-4 text-purple-300">What we do, as your SDR team</h3>
              <ul className="space-y-3">
                {ourPart.map((t) => (
                  <li key={t} className="flex gap-3 text-gray-300 text-sm leading-relaxed">
                    <span className="text-purple-400">✓</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-4 text-purple-300">What your AE does</h3>
              <ul className="space-y-3">
                {yourPart.map((t) => (
                  <li key={t} className="flex gap-3 text-gray-300 text-sm leading-relaxed">
                    <span className="text-purple-400">✓</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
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
              Would it be a bad idea to find out what your AEs could do with a calendar full of demos?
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
