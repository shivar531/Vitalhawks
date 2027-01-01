import React from "react";

// What the buyer says, and the question to ask next. Each page passes its own.
export default function Objections({ title, intro, who, pairs }) {
  return (
    <section className="relative z-10 border-t border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-3xl sm:text-4xl font-semibold mb-4 max-w-3xl">{title}</h2>
        <p className="text-soft max-w-3xl mb-10 leading-relaxed">{intro}</p>
        <div className="grid gap-6 md:grid-cols-2">
          {pairs.map(([said, ask]) => (
            <div key={said} className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-sm text-soft">{who} says</p>
              <p className="mt-1 text-lg font-semibold">{said}</p>
              <p className="mt-5 text-sm text-soft">Your team asks</p>
              <p className="mt-1 text-lg text-accent">{ask}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
