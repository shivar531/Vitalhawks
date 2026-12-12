import { useEffect } from "react";
// seo-pages.mjs is the single source for every page title and description,
// so the browser shows the same title Google sees in the prerendered HTML.
import { pages } from "../../scripts/seo-pages.mjs";

const PAGE_BY_PATH = Object.fromEntries(pages.map((p) => [p.path, p]));

const SITE = "https://www.vitalhawks.com";

const HOME = PAGE_BY_PATH["/"];

const DEFAULTS = {
  title: HOME.title,
  description: HOME.description,
  url: SITE + "/",
  image: SITE + "/og-image.png",
};

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    const [key, val] = selector
      .replace("meta[", "")
      .replace("]", "")
      .split("=");
    el.setAttribute(key, val.replace(/["']/g, ""));
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
  return el;
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
  return el;
}

/**
 * Sets page-specific SEO metadata: title, description, canonical,
 * Open Graph, Twitter cards, robots, and optional FAQ schema.
 * Title and description come from seo-pages.mjs when the path is listed there.
 */
export default function useSeo({ title: fallbackTitle, description: fallbackDescription, path, faqs, noindex }) {
  const cfg = PAGE_BY_PATH[path];
  const title = cfg?.title || fallbackTitle;
  const description = cfg?.description || fallbackDescription;
  const robots = noindex || cfg?.noindex ? "noindex, follow" : "index, follow";

  useEffect(() => {
    const url = SITE + path;

    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setLink("canonical", url);
    setMeta('meta[name="robots"]', "content", robots);
    setMeta('meta[property="og:site_name"]', "content", "VitalHawks");

    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:type"]', "content", "website");

    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
    setMeta('meta[name="twitter:card"]', "content", "summary_large_image");

    // FAQ structured data — can earn expandable Q&A results in Google
    let script;
    if (faqs && faqs.length) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo-faq", "true");
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      });
      document.head.appendChild(script);
    }

    // On unmount, set the tags of the page the visitor moved to (from
    // seo-pages.mjs), so pages without their own useSeo still get the
    // right title instead of the one from the page before.
    return () => {
      const next = PAGE_BY_PATH[window.location.pathname];
      const nextTitle = next?.title || DEFAULTS.title;
      const nextDescription = next?.description || DEFAULTS.description;
      const nextUrl = next ? SITE + next.path : DEFAULTS.url;
      document.title = nextTitle;
      setMeta('meta[name="description"]', "content", nextDescription);
      setLink("canonical", nextUrl);
      setMeta('meta[property="og:title"]', "content", nextTitle);
      setMeta('meta[property="og:description"]', "content", nextDescription);
      setMeta('meta[property="og:url"]', "content", nextUrl);
      setMeta('meta[name="twitter:title"]', "content", nextTitle);
      setMeta('meta[name="twitter:description"]', "content", nextDescription);
      setMeta('meta[name="robots"]', "content", next?.noindex ? "noindex, follow" : "index, follow");
      if (script && script.parentNode) script.parentNode.removeChild(script);
    };
  }, [title, description, path, faqs, robots]);
}
