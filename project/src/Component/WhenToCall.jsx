import React from "react";

const wrap = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14";

// When to call and what to ask. layout: "table", "cards" or "timeline".
export default function WhenToCall({ title, intro, heads, rows, note, layout = "table" }) {
  return (
    <section className={`relative z-10 border-t border-line ${layout === "timeline" ? "bg-surface" : ""}`}>
      <div className={layout === "timeline" ? `${wrap} grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16` : wrap}>
        <div>
          <h2 className="text-3xl sm:text-4xl font-semibold mb-4 max-w-3xl">{title}</h2>
          <p className="text-soft max-w-3xl leading-relaxed">{intro}</p>
        </div>
        {layout === "table" && (
          <div className="mt-10 rounded-2xl border border-line overflow-hidden bg-surface">
            <table className="block sm:table w-full text-left">
              <thead className="hidden sm:table-header-group bg-tint">
                <tr>{heads.map((h) => <th key={h} scope="col" className="p-4 font-semibold">{h}</th>)}</tr>
              </thead>
              <tbody className="block sm:table-row-group">
                {rows.map(([when, ...cells]) => (
                  <tr key={when} className="block sm:table-row border-t border-line">
                    <th scope="row" className="block sm:table-cell p-4 font-semibold align-top sm:w-1/4">{when}</th>
                    {cells.map((c, i) => (
                      <td key={c} className="block sm:table-cell px-4 pb-3 sm:p-4 text-soft align-top">
                        <span className="sm:hidden font-medium text-ink">{heads[i + 1]}: </span>{c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {layout === "cards" && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {rows.map(([when, what, ask]) => (
              <div key={when} className="rounded-2xl bg-tint p-6">
                <h3 className="text-xl font-semibold">{when}</h3>
                <p className="mt-2 text-soft leading-relaxed">{what}</p>
                <p className="mt-4 text-lg font-medium text-accent">{ask}</p>
              </div>
            ))}
          </div>
        )}
        {layout === "timeline" && (
          <ol className="border-l-2 border-accent">
            {rows.map(([when, what, ask]) => (
              <li key={when} className="pl-6 pb-8 last:pb-0">
                <h3 className="text-xl font-semibold">{when}</h3>
                <p className="mt-1 text-soft leading-relaxed">{what}</p>
                <p className="mt-2 font-medium text-accent">{ask}</p>
              </li>
            ))}
          </ol>
        )}
        {note && <p className={`text-soft max-w-3xl leading-relaxed ${layout === "timeline" ? "" : "mt-6"}`}>{note}</p>}
      </div>
    </section>
  );
}
