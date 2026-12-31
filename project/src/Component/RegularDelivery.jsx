import React from "react";

// Offer for customers who need a new list on a schedule.
export default function RegularDelivery({ who = "decision-makers" }) {
  return (
    <section className="relative z-10 border-t border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl font-semibold mb-4">
            One large list is not our goal. A long-term partnership is.
          </h2>
          <p className="text-soft max-w-3xl leading-relaxed">
            What does your team do when the current list is finished? We want to be the company you trust for your database, year after year.
          </p>
          <p className="mt-4 text-ink font-medium max-w-3xl leading-relaxed">
            Our team can deliver a new database every week, every 2 weeks or every month, made to your need, so you always have new {who} to call.
          </p>
        </div>
        <a
          href="https://calendly.com/shiva-vitalhawks/15min"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block justify-self-start whitespace-nowrap px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
        >
          Book a 15-minute call
        </a>
      </div>
    </section>
  );
}
