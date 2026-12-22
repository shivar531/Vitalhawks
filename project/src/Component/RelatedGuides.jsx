import React from "react";
import { Link } from "react-router-dom";

// Small in-content link block so buyer guides link to each other (Google and
// AI crawlers find pages through internal links). Paths must match App.jsx.
export default function RelatedGuides({ links, heading = "Related guides" }) {
  return (
    <section className="relative z-10 border-t border-line bg-page text-ink">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="text-sm text-mute mb-4">{heading}</h2>
        <div className="flex flex-wrap gap-3">
          {links.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              className="px-4 py-2 rounded-lg border border-line bg-surface text-sm text-soft hover:text-ink hover:border-line transition"
            >
              {l.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
