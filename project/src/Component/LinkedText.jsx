import React from "react";
import { Link } from "react-router-dom";

// Turns "See [our pricing](/Pricing) first." into text with a working link,
// so guide pages that are written as plain data can link inside a sentence.
export default function LinkedText({ children }) {
  return String(children).split(/(\[[^\]]+\]\(\/[^)]+\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\((\/[^)]+)\)$/);
    return m ? (
      <Link key={i} to={m[2]} className="text-accent underline underline-offset-4 hover:text-ink">{m[1]}</Link>
    ) : part;
  });
}
