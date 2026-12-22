import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

// Lead generation, written around the gap: where the reader is today, where they could be,
// and how we close the distance. We book meetings with their sales team and join to introduce the prospect.
const CALL_URL = "https://calendly.com/shiva-vitalhawks/15min";

const today = [
  "How are your first meetings happening right now: referrals, cold outreach, or whoever happens to reply?",
  "Who on your team is chasing those meetings, and what are they not doing while they chase?",
  "How many meetings did your team have last month with people who could actually buy?",
];

const future = [
  "Your team starts every week with the right first meetings already on the calendar.",
  "Every meeting is with someone who has a real need and can make the decision.",
  "Your best people spend the whole week selling, not chasing.",
  "You plan your next quarter around a pipeline you can count on.",
];

const ourPart = [
  "Pick the right companies to go after, together with you",
  "Start the conversation with the right people there",
  "Check there is a real need, the right timing and someone who can decide",
  "Book the meeting with your team",
  "Hand over a short brief: who they are, why they said yes and what they care about",
  "Join the meeting to introduce them and make sure they show up",
];

const yourPart = ["Run the meeting", "Move the deal forward and close it"];

const steps = [
  { title: "Getting started", text: "We learn what you sell, who your best customers are and what a good first meeting looks like for your team." },
  { title: "We start the conversations", text: "Once we agree on the companies and the message, we start reaching out." },
  { title: "Meetings with your team", text: "Every meeting comes with a short brief, and we join to introduce the prospect to your team." },
];

const faqs = [
  {
    q: "What does VitalHawks do in lead generation?",
    a: "We start conversations with the right companies, check there is a real need and book meetings with your team, with a short brief for each one. We join the meeting to introduce them, and your team takes it from there.",
  },
  {
    q: "Does this work for our industry?",
    a: "It works wherever a sale starts with a first meeting, whether you sell software, services, equipment or anything else to other businesses.",
  },
  {
    q: "Why not hire someone to do this in-house?",
    a: "You can. It is worth asking how long it takes to hire and train someone, and what happens to your pipeline while you wait. We start once we agree the plan, without the hiring.",
  },
  {
    q: "Do you join the meeting?",
    a: "Yes. Someone from VitalHawks joins to introduce the prospect to your team and make sure they show up. From there, your team runs the meeting and closes.",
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
  "inline-block px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition";

const Tick = () => <span className="text-accent">✓</span>;

export default function LeadGeneration() {
  useSeo({
    title: "B2B Lead Generation: Meetings Booked With Your Sales Team | VitalHawks",
    description:
      "VitalHawks starts conversations with the right companies, checks there is a real need and books meetings with your sales team, then joins to introduce them so they show up. Works across industries.",
    path: "/lead-generation",
  });

  return (
    <div className="relative bg-page text-ink overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="on-plum hero-band relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-12 text-center">
        <p className="text-sm text-accent mb-4 ">B2B lead generation &amp; appointment setting for India, US, UK and UAE</p>
        <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">
          Where would your business be if{" "}
          <span className="">the right meetings showed up every week?</span>
        </h1>
        <p className="mt-6 text-soft max-w-3xl mx-auto text-lg leading-relaxed">
          We do lead generation for B2B companies in any industry. We start the conversations, book the meetings with
          your sales team and join each one to introduce the prospect, so they show up. Your team does what it does best:
          sell.
        </p>
        <p className="mt-4 text-soft max-w-3xl mx-auto text-base leading-relaxed">
          In short, this is appointment setting done for you: we book meetings
          with B2B buyers who have a real need, send your team a short brief on
          each one, and join the call to introduce them. Want to check the
          quality of our data first?{" "}
          <Link to="/SampleList" className="text-accent underline underline-offset-4 hover:text-ink">
            Get 10 free verified leads
          </Link>
          .
        </p>
        <div className="mt-8">
          <a href={CALL_URL} target="_blank" rel="noopener noreferrer" className={ctaClass}>
            Book a call
          </a>
        </div>
      </section>

      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-sm text-accent mb-3 ">Where you are today</p>
          <h2 className="text-3xl font-semibold mb-8">Be honest for a moment</h2>
          <ul className="space-y-4">
            {today.map((q) => (
              <li key={q} className="flex gap-3 text-soft text-lg leading-relaxed">
                <span className="text-accent">?</span>
                <span>{q}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-soft leading-relaxed">
            What has that cost you this year? The deals that went to a competitor who reached the buyer first. The months
            your best people spent chasing meetings instead of closing them. The Monday mornings that start with an empty
            calendar. It probably feels like growth depends on luck more than it should.
          </p>
        </div>
      </section>

      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-sm text-accent mb-3 ">Where you could be</p>
          <h2 className="text-3xl font-semibold mb-8">Now picture this</h2>
          <ul className="space-y-4">
            {future.map((t) => (
              <li key={t} className="flex gap-3 text-ink text-lg leading-relaxed">
                <Tick />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-soft leading-relaxed">
            Hiring, targets and growth stop being guesses, because you know where next month's sales are coming from.
          </p>
        </div>
      </section>

      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-sm text-accent mb-3 ">The gap</p>
          <h2 className="text-3xl font-semibold mb-3">How we close it</h2>
          <p className="text-soft mb-8 max-w-3xl leading-relaxed">
            The distance between those two pictures is rarely your product or your team. It is the work that happens
            before the first meeting, and that is the part we take off your plate.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-tint p-6">
              <h3 className="font-semibold mb-4 text-accent">What we do</h3>
              <ul className="space-y-3">
                {ourPart.map((t) => (
                  <li key={t} className="flex gap-3 text-soft text-sm leading-relaxed">
                    <Tick />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-4 text-accent">What your team does</h3>
              <ul className="space-y-3">
                {yourPart.map((t) => (
                  <li key={t} className="flex gap-3 text-soft text-sm leading-relaxed">
                    <Tick />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-8">How it works</h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-line bg-surface p-6">
                <h3 className="font-semibold mb-2 text-accent">{i + 1}. {s.title}</h3>
                <p className="text-soft text-sm leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-8">Common questions</h2>
          <div className="space-y-6">
            {faqs.map((f) => (
              <div key={f.q} className="border-b border-line pb-5">
                <h3 className="text-lg mb-2">{f.q}</h3>
                <p className="text-soft leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <p className="text-soft mb-5">
              Would it be a bad idea to find out how big that gap really is for your business?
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
