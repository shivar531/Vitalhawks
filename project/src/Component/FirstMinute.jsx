import React from "react";

const wrap = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14";

// Three opening questions for a call. layout: "list", "columns" or "band".
export default function FirstMinute({ title, intro, questions, layout = "list" }) {
  const band = layout === "band";
  return (
    <section className={`relative z-10 ${band ? "on-plum bg-plum" : "border-t border-line"}`}>
      <div className={wrap}>
        <h2 className={`text-3xl sm:text-4xl font-semibold mb-4 max-w-3xl ${band ? "text-ink" : ""}`}>{title}</h2>
        <p className="text-soft max-w-3xl mb-10 leading-relaxed">{intro}</p>
        {layout === "list" ? (
          <ol className="divide-y divide-line border-y border-line">
            {questions.map(([q, why], i) => (
              <li key={q} className="grid gap-3 md:grid-cols-[3rem_1fr_1fr] md:gap-8 py-6">
                <span aria-hidden="true" className="text-3xl font-semibold text-accent">{i + 1}</span>
                <p className="text-xl font-medium leading-snug">{q}</p>
                <p className="text-soft leading-relaxed">{why}</p>
              </li>
            ))}
          </ol>
        ) : (
          <ol className="grid gap-8 md:grid-cols-3">
            {questions.map(([q, why], i) => (
              <li key={q} className={band ? "border-t border-line pt-6" : "rounded-2xl border border-line bg-surface p-6"}>
                <span className="text-sm text-soft">Question {i + 1}</span>
                <p className={`mt-2 text-xl font-medium leading-snug ${band ? "text-ink" : ""}`}>{q}</p>
                <p className="mt-3 text-soft leading-relaxed">{why}</p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
