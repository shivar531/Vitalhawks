import React from "react";
import { Link } from "react-router-dom";

// Small in-content link block so buyer guides link to each other (Google and
// AI crawlers find pages through internal links). Paths must match App.jsx.
export default function RelatedGuides({ links, heading = "Related guides" }) {
  return (
    <section className="relative z-10 border-t border-white/10 bg-[#050507] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="text-sm tracking-[0.15em] uppercase text-gray-500 mb-4">{heading}</h2>
        <div className="flex flex-wrap gap-3">
          {links.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              className="px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-sm text-gray-300 hover:text-white hover:border-purple-400/50 transition"
            >
              {l.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
