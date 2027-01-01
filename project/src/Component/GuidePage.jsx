import React from "react";
import SixLayerTag from "./SixLayerTag";
import { Link } from "react-router-dom";
import useSeo from "../utils/useSeo";
import RelatedGuides from "./RelatedGuides";
import LinkedText from "./LinkedText";

// Shared layout for answer-first buyer guides. Each guide passes plain data:
// a short answer, sections (paragraphs, bullet lists, a table, links) and FAQs.
// FAQ answers are always in the HTML and mirrored in inline FAQPage JSON-LD.
//
// Offer facts used across guides (confirmed): custom lists built around direct
// mobile numbers of decision-makers with verified work emails alongside, verified by our team,
// 100% accuracy guarantee (every wrong number replaced free),
// ₹29 per lead for India contacts and ₹36 (about $0.40) for international
// contacts, 10 free verified leads first.

const linkClass = "text-accent underline underline-offset-4 hover:text-ink";

function Section({ s }) {
  return (
    <section className="relative z-10 border-t border-line">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6">{s.h2}</h2>
        {(s.paras || []).map((p) => (
          <p key={p} className="text-soft leading-relaxed mb-4 max-w-3xl">
            <LinkedText>{p}</LinkedText>
          </p>
        ))}
        {s.list && (
          <ul className="text-soft space-y-3 max-w-3xl mb-4">
            {s.list.map((item) => (
              <li key={item.title || item} className="leading-relaxed">
                {item.title ? (
                  <>
                    <span className="font-medium text-ink">{item.title}</span>
                    {item.text ? <span className="text-soft"> {item.text}</span> : null}
                  </>
                ) : (
                  <span className="tick block">{item}</span>
                )}
              </li>
            ))}
          </ul>
        )}
        {s.steps && (
          <ol className="list-decimal pl-6 text-soft space-y-3 max-w-3xl mb-4">
            {s.steps.map((item) => (
              <li key={item.title} className="leading-relaxed">
                <span className="font-medium text-ink">{item.title}</span>
                <span className="text-soft"> {item.text}</span>
              </li>
            ))}
          </ol>
        )}
        {s.table && (
          <div className="overflow-x-auto rounded-2xl border border-line mt-6 mb-4">
            <table className="w-full text-sm text-left">
              <thead className="bg-surface text-soft">
                <tr>
                  {s.table.head.map((h, i) => (
                    <th key={h || i} className="p-4 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.table.rows.map((r) => (
                  <tr key={r[0]} className="border-t border-line">
                    {r.map((c, i) =>
                      i === 0 ? (
                        <th key={i} scope="row" className="p-4 font-medium text-ink">
                          {c}
                        </th>
                      ) : (
                        <td key={i} className="p-4 text-soft">
                          {c}
                        </td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {s.links && (
          <div className="mt-6 flex flex-wrap gap-3">
            {s.links.map((l) => {
              const cls =
                "px-4 py-2 rounded-lg border border-line bg-surface text-sm text-soft hover:text-ink hover:border-line transition";
              const inner = (
                <>
                  {l.name}
                  {l.note ? <span className="text-mute"> · {l.note}</span> : null}
                </>
              );
              // Outside sources (e.g. a regulator's page) open in a new tab.
              return /^https?:\/\//.test(l.path) ? (
                <a key={l.path} href={l.path} target="_blank" rel="noopener noreferrer nofollow" className={cls}>
                  {inner}
                </a>
              ) : (
                <Link key={l.path} to={l.path} className={cls}>
                  {inner}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default function GuidePage({
  path,
  eyebrow = "Buying guide",
  h1,
  h1Accent,
  shortAnswer,
  offerLine,
  sections = [],
  faqs = [],
  ctaHeading = "Would it be a bad idea to test 10 leads before you decide?",
  ctaText = "Tell us who you sell to. We build 10 verified leads to that brief for free, each with a direct mobile number and a work email. Check them yourself, then decide.",
  related = [],
}) {
  useSeo({ path });

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="relative bg-page text-ink overflow-hidden">
      {faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <section className="on-plum hero-band relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-12">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 text-center">
          {eyebrow}
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold leading-tight text-center">
          {h1}
          {h1Accent ? (
            <>
              {" "}
              <span className="">
                {h1Accent}
              </span>
            </>
          ) : null}
        </h1>

        <div className="mt-10 rounded-2xl border border-line bg-tint p-6 sm:p-8">
          <p className="text-sm text-accent mb-3">Short answer</p>
          <p className="text-ink text-lg leading-relaxed">{shortAnswer}</p>
          <p className="text-soft mt-4 leading-relaxed">
            {offerLine ||
              "VitalHawks builds custom B2B lead lists around the direct mobile numbers of decision-makers, with verified work emails alongside, for teams selling into India, the US, UK and UAE. Every mobile and email is verified by our team, every wrong number is replaced free under our 100% accuracy guarantee, and the price is ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts."}{" "}
            <Link to="/SampleList" className={linkClass}>
              Get 10 free verified leads
            </Link>{" "}
            and judge them yourself.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/SampleList"
              className="px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
            >
              Get 10 free verified leads
            </Link>
            <Link
              to="/Pricing"
              className="px-6 py-3 rounded-lg border border-line text-ink text-sm font-medium hover:bg-surface transition"
            >
              See pricing
            </Link>
          </div>
        </div>
      </section>

      {sections.map((s) => (
        <Section key={s.h2} s={s} />
      ))}

      {faqs.length > 0 && (
        <section className="relative z-10 border-t border-line">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-8">Frequently asked questions</h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-xl border border-line bg-surface p-5">
                  <summary className="cursor-pointer font-medium text-ink list-none flex justify-between gap-4">
                    {f.q}
                    <span className="text-accent group-open:rotate-45 transition">+</span>
                  </summary>
                  <p className="mt-3 text-soft text-sm leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="relative z-10 border-t border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold">{ctaHeading}</h2>
          <p className="text-soft mt-4 max-w-2xl mx-auto">{ctaText}</p>
          <Link
            to="/SampleList"
            className="inline-block mt-8 px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
          >
            Get 10 free verified leads
          </Link>
        </div>
      </section>

      {related.length > 0 && <RelatedGuides links={related} />}
    </div>
  );
}
