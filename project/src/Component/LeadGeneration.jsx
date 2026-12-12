import React from "react";
import useSeo from "../utils/useSeo";

// Done-for-you lead generation: we book the first meeting with the client's team.
// No price on the page: every engagement is quoted after a call.
const CALL_URL = "https://calendly.com/shiva-vitalhawks/15min";

const offers = [
  {
    title: "We find your ideal buyers",
    text: "We map the companies that fit your offer and the people inside them who make the buying decision.",
  },
  {
    title: "We start the conversation",
    text: "Our team reaches out on your behalf by phone, LinkedIn and personal follow-ups, in a voice that fits your brand.",
  },
  {
    title: "We qualify every prospect",
    text: "We check need, timing and decision power before anyone reaches you, so your team never sits through a call that goes nowhere.",
  },
  {
    title: "We book the meeting for you",
    text: "Interested buyers are booked straight onto your team's calendar, with a short note on who they are and what they want.",
  },
];

const steps = [
  { title: "Strategy call", text: "We learn what you sell, who buys it and what a good meeting looks like for your team." },
  { title: "Plan and launch", text: "We agree your target buyers, the message and the meeting goals, then start reaching out." },
  { title: "Meetings on your calendar", text: "Qualified buyers land on calls with your team. You get regular updates and we keep improving the results." },
];

const gets = [
  "First meetings with real decision-makers, booked on your calendar",
  "A short brief before every call, so your team walks in prepared",
  "Follow-up on no-shows and reschedules, handled by us",
  "Regular updates on outreach, replies and meetings booked",
];

const faqs = [
  {
    q: "What exactly do you do?",
    a: "We find the right decision-makers for your offer, reach out to them on your behalf, qualify their interest and book the first meeting with your team. Your team takes it from there.",
  },
  {
    q: "Who is this service for?",
    a: "B2B companies with a considered sale, where one good meeting with the right buyer is worth a lot, and whose team would rather spend its time closing than prospecting.",
  },
  {
    q: "What counts as a qualified meeting?",
    a: "We agree the criteria with you before we start: the type of company, the buyer's role, and the need or timing you care about. Only prospects who meet them are booked.",
  },
  {
    q: "How is it priced?",
    a: "Every engagement is planned around your market and goals, so we share pricing after a short call.",
  },
  {
    q: "How soon do meetings start?",
    a: "Once we have agreed the plan, outreach starts right away and the first meetings usually follow within the first few weeks.",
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
    title: "B2B Lead Generation & Appointment Setting | VitalHawks",
    description:
      "Done-for-you B2B lead generation. We find your ideal buyers, reach out on your behalf, qualify them and book the first meeting with your team.",
    path: "/lead-generation",
  });

  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-12 text-center">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase">Lead generation</p>
        <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">
          We book meetings{" "}
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">with your buyers</span>
        </h1>
        <p className="mt-6 text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
          Your team should be closing deals, not chasing them. We find the decision-makers who need what you sell,
          start the conversation and book the first call with your team.
        </p>
        <div className="mt-8">
          <a href={CALL_URL} target="_blank" rel="noopener noreferrer" className={ctaClass}>
            Book a call
          </a>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-8">What we handle for you</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
          <h2 className="text-3xl font-semibold mb-8">What you get</h2>
          <ul className="space-y-4">
            {gets.map((g) => (
              <li key={g} className="flex gap-3 text-gray-300 leading-relaxed">
                <span className="text-purple-400">✓</span>
                <span>{g}</span>
              </li>
            ))}
          </ul>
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
            <p className="text-gray-300 mb-5">Want more first meetings with the right buyers? Let's talk.</p>
            <a href={CALL_URL} target="_blank" rel="noopener noreferrer" className={ctaClass}>
              Book a call
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
