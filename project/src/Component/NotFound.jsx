import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Home } from "lucide-react";

const helpfulLinks = [
  { label: "Pricing", to: "/Pricing" },
  { label: "Industries", to: "/Industries" },
  { label: "Get 10 free verified leads", to: "/SampleList" },
  { label: "Contact us", to: "/Contact" },
];

export default function NotFound() {
  // Unknown URLs are served with the app shell, so tell search engines not to
  // index them as copies of the home page.
  useEffect(() => {
    document.title = "Page not found | VitalHawks";
    let robots = document.head.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.appendChild(robots);
    }
    robots.setAttribute("content", "noindex, follow");
    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) canonical.parentNode.removeChild(canonical);
  }, []);

  return (
    <section className="relative bg-page text-ink overflow-hidden min-h-[80vh] flex items-center">
      {/* Background glow */}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-40 pb-24 text-center relative z-10">
        {/* Badge */}
        <div className="mb-8 text-sm text-soft">
          Page not found
        </div>

        {/* 404 */}
        <h1 className="text-7xl sm:text-8xl md:text-9xl font-bold leading-none ">
          404
        </h1>

        <h2 className="mt-6 text-2xl sm:text-3xl font-semibold">
          This page doesn&rsquo;t exist.
        </h2>

        <p className="mt-4 text-soft text-base sm:text-lg max-w-xl mx-auto">
          The link may be broken or the page may have moved. Let&rsquo;s get you
          back to verified contact data.
        </p>

        {/* Primary actions */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-call hover:bg-call-deep transition-colors font-medium text-white"
          >
            <Home className="w-4 h-4" />
            Back to home
          </Link>
          <Link
            to="/Contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-line hover:bg-surface transition-colors font-medium text-ink"
          >
            Talk to us
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Helpful links */}
        <div className="mt-12 pt-8 border-t border-line">
          <p className="text-sm text-mute mb-4">Popular pages</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {helpfulLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm text-soft hover:text-accent transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
