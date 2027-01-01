import React from "react";

// The six checks every contact passes, as confirmed by Shiva on 31 Dec 2026.
const LAYERS = [
  ["Job title", "The contact holds the job title you asked for."],
  ["Employee size", "The company matches the employee size you asked for."],
  ["Location", "The contact is in the location you asked for."],
  ["Company type", "The company is a product or service business, as you need."],
  ["Exclusions", "Every company or contact you ask us to exclude is removed."],
  ["Email and business contact", "The email and direct business contact belong to the right person."],
];

export default function SixLayers({ wrap = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14", section = "", intro = "Our team verifies every contact on six points before it reaches you.", texts }) {
  return (
    <section className={section}>
      <div className={wrap}>
        <h2 className="text-3xl sm:text-4xl font-semibold">6 layers of verification before delivery</h2>
        <p className="mt-3 text-soft max-w-3xl leading-relaxed">
          {intro}
        </p>
        <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {LAYERS.map(([title, text], i) => (
            <li key={title} className="border-t-2 border-ink pt-5">
              <p className="text-sm text-soft mb-1">Layer {i + 1}</p>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-soft leading-relaxed">{texts ? texts[i] : text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
