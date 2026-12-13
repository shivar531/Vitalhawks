import React from "react";
import { Link } from "react-router-dom";
// seo-pages.mjs is the single source for titles, descriptions and lastmod,
// so the visible "Last updated" date, the Article schema and the sitemap agree.
import { pages, SITE_URL } from "../../scripts/seo-pages.mjs";

const PAGE_BY_PATH = Object.fromEntries(pages.map((p) => [p.path, p]));

// Date each guide first went live (first commit of its component in git).
// Update dateModified by changing `lastmod` in seo-pages.mjs, not here.
const PUBLISHED = {
  "/direct-dial-vs-mobile": "2026-12-12",
  "/how-to-build-a-prospect-list": "2026-12-12",
  "/waterfall-enrichment-vs-hand-verified": "2026-12-12",
  "/verified-email-accuracy": "2026-12-11",
  "/b2b-cold-calling-mobile-rules": "2026-12-12",
  "/mobile-number-providers-compared": "2026-12-12",
  "/custom-lead-list-vs-database": "2026-12-11",
  "/b2b-lead-list-pricing": "2026-12-11",
};

function formatDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return `${d} ${months[m - 1]} ${y}`;
}

// Byline under a guide's H1 ("By Shiva Rathi, founder · Last updated ...")
// plus inline Article JSON-LD, so both are in the prerendered HTML that
// Google and AI crawlers read (not added later by useEffect).
export default function GuideByline({ path, className = "" }) {
  const page = PAGE_BY_PATH[path];
  // Only guides listed in PUBLISHED get a byline (not landing pages).
  if (!page || !PUBLISHED[path] || !page.lastmod) return null;
  const modified = page.lastmod;
  const published = PUBLISHED[path];
  const url = SITE_URL + path;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.title.replace(/\s*\|\s*VitalHawks\s*$/, ""),
    description: page.description,
    url,
    mainEntityOfPage: url,
    datePublished: published,
    dateModified: modified,
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: "Shiva Rathi",
      jobTitle: "Founder",
      url: SITE_URL + "/about",
      worksFor: { "@type": "Organization", name: "VitalHawks", url: SITE_URL + "/" },
    },
    publisher: {
      "@type": "Organization",
      name: "VitalHawks",
      url: SITE_URL + "/",
      logo: { "@type": "ImageObject", url: SITE_URL + "/logo_2.png" },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <p className={`mt-5 text-sm text-gray-500 text-center ${className}`}>
        By{" "}
        <Link to="/about" className="text-gray-300 hover:text-white underline underline-offset-4">
          Shiva Rathi
        </Link>
        , founder of VitalHawks · Last updated{" "}
        <time dateTime={modified}>{formatDate(modified)}</time>
      </p>
    </>
  );
}
