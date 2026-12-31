import React from "react";
import { Link } from "react-router-dom";

const wrap = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14";

// Who to call in each kind of company. Each case: [kind, who to call, why, link, link text].
// layout: "bars" or "rows".
export default function WhoDecides({ title, intro, cases, layout = "bars" }) {
  const more = (to, text) => to && (
    <Link to={to} className="mt-3 inline-block text-sm text-accent underline underline-offset-4">{text}</Link>
  );
  return (
    <section className="relative z-10 border-t border-line">
      <div className={wrap}>
        <h2 className="text-3xl sm:text-4xl font-semibold mb-4 max-w-3xl">{title}</h2>
        <p className="text-soft max-w-3xl mb-10 leading-relaxed">{intro}</p>
        {layout === "bars" ? (
          <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            {cases.map(([kind, call, why, to, text]) => (
              <div key={kind} className="border-l-4 border-accent pl-6">
                <h3 className="text-xl font-semibold">{kind}</h3>
                <p className="mt-2 font-medium text-accent">{call}</p>
                <p className="mt-2 text-soft leading-relaxed">{why}</p>
                {more(to, text)}
              </div>
            ))}
          </div>
        ) : (
          <div className="divide-y divide-line border-y border-line">
            {cases.map(([kind, call, why, to, text]) => (
              <div key={kind} className="grid gap-2 md:grid-cols-[1fr_1.6fr] md:gap-10 py-6">
                <h3 className="text-xl font-semibold">{kind}</h3>
                <div>
                  <p className="font-medium text-accent">{call}</p>
                  <p className="mt-1 text-soft leading-relaxed">{why}</p>
                  {more(to, text)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
