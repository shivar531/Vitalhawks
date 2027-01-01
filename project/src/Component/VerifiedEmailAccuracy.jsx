import React from "react";
import SixLayerTag from "./SixLayerTag";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

// Route: /verified-email-accuracy
// Query targets: "verified mobile numbers B2B", "verified email accuracy", "what does a 100% accuracy guarantee mean",
// "reasonable bounce rate from a paid data provider", "how to test a B2B email list",
// "why do verified emails bounce".
// Facts used only from the confirmed offer: mobile-number-focused custom lists built to
// criteria (direct mobiles + work emails, confirmed by Shiva 11 Dec 2026), verified by our team, 100% accuracy guarantee (every wrong number replaced free, within 48 hours;
// updated 22 Dec 2026 - never claim the data itself is 100% correct), ₹29 per lead India / ₹36 (about $0.40)
// international, 10 free verified leads first. Shiva confirmed 11 Dec 2026: wrong mobiles are
// replaced free and US mobiles are scrubbed against the National Do Not Call Registry.
// No bounce-rate guarantee, refund, delivery-time or other compliance claims. Outside numbers are cited by name + link + date.

const TITLE =
  "Our 100% Accuracy Guarantee: Mobiles & Emails | VitalHawks";
const DESCRIPTION =
  "What a 100% accuracy guarantee on mobiles and emails means: why contacts go stale, how wrong numbers are replaced free, and a 5-step test for any list.";

const APOLLO_URL =
  "https://www.apollo.io/insights/whats-a-reasonable-benchmark-for-email-bounce-rates-when-using-a-paid-data-provider";
const LUSHA_URL = "https://www.lusha.com/blog/b2b-data-decay/";

const faqs = [
  {
    q: "What does the 100% accuracy guarantee mean?",
    a: "It means you only pay for numbers that work. Every contact is verified by our team before delivery, so the direct mobile number and work email belong to the right person, at the right company, in the right role. If any number still turns out to be wrong, tell us and we replace it free within 48 hours. It is a guarantee backed by replacement, not a claim that no contact will ever be wrong, because people change jobs and data goes stale.",
  },
  {
    q: "Do VitalHawks lists include mobile numbers?",
    a: "Yes. VitalHawks is built around direct mobile numbers of decision-makers, with verified work emails alongside, so your reps can call first and email second. Every contact is verified by our team before delivery.",
  },
  {
    q: "What if a mobile number turns out to be wrong?",
    a: "Tell us and we replace that mobile number free within 48 hours. That is what the 100% accuracy guarantee covers: you should not pay for a number that does not reach the person you asked for.",
  },
  {
    q: "Are US mobile numbers checked against the Do Not Call list?",
    a: "Yes. Every US mobile number is scrubbed against the National Do Not Call Registry before your list is delivered.",
  },
  {
    q: "What is the difference between a 'verified' email and one verified by our team?",
    a: "Many tools call an email 'verified' when an automated check says the mailbox accepts mail. That does not tell you whether the person still works there or holds the title you want. Our team also checks that the contact, the company and the role match your brief before the email goes on your list.",
  },
  {
    q: "What bounce rate should I expect from a bought B2B list?",
    a: "A commonly cited benchmark is under 2% total bounce rate, with hard bounces ideally below 1% (Apollo, April 2026). Use it as a yardstick when you test any provider's sample, including ours. VitalHawks does not promise a bounce-rate number; we ask you to measure it yourself on the 10 free leads.",
  },
  {
    q: "Why do verified emails go bad after delivery?",
    a: "Because people move. Lusha's own measurement, updated in December 2026, found that roughly 12% of US VP and C-suite sales leaders in its database changed company within 12 months. Any list, from any provider, starts going stale the day it is delivered, so send to it soon and re-check older lists before reusing them.",
  },
  {
    q: "How do I test the 10 free leads?",
    a: "Call five of the mobile numbers and see if the right person picks up, run the emails through your own verifier, send a small test batch from a warmed-up mailbox, check five contacts on LinkedIn for the right person and title, and note any bounces. Then compare the result with any other provider you are considering.",
  },
  {
    q: "How much does a verified list cost?",
    a: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, down to ₹24 a lead on bigger packs. There are no seats, credits or annual contract, and you keep the file.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const rows = [
  {
    label: "What gets checked",
    auto: "The mailbox accepts mail (SMTP / syntax / domain checks)",
    hand: "Mailbox and mobile, plus the person, company and title match your brief",
  },
  {
    label: "Mobile numbers",
    auto: "Format or carrier lookup only - says the number exists, not whose it is",
    hand: "Direct mobile verified by our team against the person on your brief",
  },
  {
    label: "Catches people who left",
    auto: "Often not - many old mailboxes still accept mail or are catch-all",
    hand: "Yes, the role is checked before the contact goes on your list",
  },
  {
    label: "Catch-all domains",
    auto: "Usually marked 'risky' or 'unknown'",
    hand: "Checked against the person and role, not just the server reply",
  },
  {
    label: "Who it suits",
    auto: "Cleaning a large file you already have",
    hand: "A new list you want to send to straight away",
  },
];

const steps = [
  {
    t: "Call five mobile numbers",
    d: "Does the right person answer, at the company and in the role you asked for? This is the fastest test of any list.",
  },
  {
    t: "Run your own verifier",
    d: "Put the 10 work emails through the email verifier you already trust. Note anything marked invalid or risky.",
  },
  {
    t: "Send a small test batch",
    d: "Send from a warmed-up mailbox, not your main domain on day one. Watch for hard bounces.",
  },
  {
    t: "Spot-check five on LinkedIn",
    d: "Is it the right person, at the right company, with the title you asked for?",
  },
  {
    t: "Write down the result",
    d: "Wrong numbers, bounces, wrong people, wrong titles. Compare it with the same test on any other provider's sample.",
  },
];

export default function VerifiedEmailAccuracy() {
  useSeo({
    title: TITLE,
    description: DESCRIPTION,
    path: "/verified-email-accuracy",
  });

  return (
    <div className="relative bg-page text-ink overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero + short answer */}
      <section className="on-plum hero-band relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-12">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 text-center">
          Data accuracy, explained
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold leading-tight text-center">
          What does a &quot;100% accuracy guarantee&quot; mean for mobile numbers and emails{" "}
          <span className="">
            (and how do you test it?)
          </span>
        </h1>
        <p className="mt-6 text-soft max-w-3xl mx-auto text-lg leading-relaxed text-center">
          If your last &quot;verified&quot; list still bounced, who paid for it: the vendor, or your domain?
        </p>

        <div className="mt-10 rounded-2xl border border-line bg-tint p-6 sm:p-8">
          <p className="text-sm text-accent mb-3">
            Short answer
          </p>
          <p className="text-ink text-lg leading-relaxed">
            At VitalHawks, the 100% accuracy guarantee means every wrong number
            is replaced free. Every contact is verified by our team before it reaches
            you, so the direct mobile number and work email match the right
            person, company and title. Contact data still goes stale, because
            people change jobs, so no honest provider can say every contact is
            correct. What we can promise is that if a mobile turns out to be
            wrong, we replace it free within 48 hours. Test a sample yourself
            either way. US mobiles are scrubbed against the National Do Not Call
            Registry before delivery.
          </p>
          <p className="text-soft mt-4 leading-relaxed">
            We build custom B2B lead lists around direct mobile numbers, with
            verified work emails, for teams selling into India, the US, UK and UAE, at ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. Get 10
            verified leads built to your criteria for free, run them through
            your own checks, and decide for yourself.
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

      {/* Verified vs verified by our team */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-3">
            &quot;Verified&quot; by a tool and verified by our team are not the same
          </h2>
          <p className="text-soft mb-8 max-w-3xl">
            Most tools mark an email &quot;verified&quot; when a server says the
            mailbox exists, and a mobile &quot;valid&quot; when the number format checks out. That is useful, but it cannot tell you whether the
            person still works there or answers that phone. The same gap appears when a tool fills one row from several sources, as we show in{" "}
            <Link to="/waterfall-enrichment-vs-hand-verified" className="text-accent underline underline-offset-4">waterfall enrichment vs a verified list</Link>.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full text-sm text-left">
              <thead className="bg-surface text-soft">
                <tr>
                  <th className="p-4 font-medium"> </th>
                  <th className="p-4 font-medium text-accent">
                    Verified by our team (VitalHawks)
                  </th>
                  <th className="p-4 font-medium">Automated check only</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-t border-line">
                    <th scope="row" className="p-4 font-medium text-ink">
                      {r.label}
                    </th>
                    <td className="p-4 text-ink">{r.hand}</td>
                    <td className="p-4 text-soft">{r.auto}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-soft mt-8 leading-relaxed max-w-3xl">
            I started VitalHawks after years around B2B contact data, watching
            good sales teams dial numbers that went nowhere and send to emails
            marked &quot;verified&quot; that still bounced. Their reps and domains
            paid the price, not the data vendor. That is why every mobile number
            and email on our lists is verified by our team before it reaches you.
            Read more{" "}
            <Link to="/about" className="text-accent underline underline-offset-4">about VitalHawks and our team</Link>.
          </p>
        </div>
      </section>

      {/* Bounce benchmark + decay */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
            What bounce rate should you expect from a bought list?
          </h2>
          <p className="text-soft leading-relaxed max-w-3xl">
            A commonly cited benchmark is a total bounce rate under 2%, with
            hard bounces ideally below 1% (
            <a
              href={APOLLO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline"
            >
              Apollo, April 2026
            </a>
            ). Use it as a yardstick when you test any provider&apos;s sample,
            ours included. We don&apos;t promise a bounce-rate number; we ask
            you to measure it on your own sends. If email is your first step,
            see{" "}
            <Link to="/business-email-list" className="text-accent underline underline-offset-4">which business emails are worth having</Link>.
          </p>

          <h3 className="text-xl font-semibold mt-10 mb-3 text-ink">
            Why accurate mobile numbers and emails still go stale
          </h3>
          <p className="text-soft leading-relaxed max-w-3xl">
            People move. Lusha&apos;s own measurement found that roughly 12% of
            US VP and C-suite sales leaders in its database changed company
            within 12 months (
            <a
              href={LUSHA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline"
            >
              Lusha, B2B data decay, updated December 2026
            </a>
            ). That is why our accuracy promise is a guarantee backed by free
            replacement rather than a claim that every contact is correct. Send to a new list
            soon after you get it, and re-check an older list before you use it
            again.
          </p>
        </div>
      </section>

      {/* 4-step test */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-8">
            How to test any list in 5 steps (start with our 10 free leads)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {steps.map((s, i) => (
              <div
                key={s.t}
                className="rounded-2xl border border-line bg-surface p-6"
              >
                <p className="text-accent text-sm mb-2">Step {i + 1}</p>
                <h3 className="font-semibold mb-2 text-ink">{s.t}</h3>
                <p className="text-soft text-sm leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
          <p className="text-soft mt-8">
            Comparing providers? See{" "}
            <Link to="/custom-lead-list-vs-database" className="text-accent underline">
              custom list vs database subscription
            </Link>
            ,{" "}
            <Link to="/apollo-alternative" className="text-accent underline">
              Apollo alternative
            </Link>
            ,{" "}
            <Link to="/uplead-alternative" className="text-accent underline">
              UpLead alternative
            </Link>
            ,{" "}
            <Link to="/zoominfo-alternative" className="text-accent underline">
              ZoomInfo alternative
            </Link>{" "}
            and{" "}
            <Link to="/done-for-you-lead-lists" className="text-accent underline">
              done-for-you lead lists
            </Link>
            .
          </p>
        </div>
      </section>

      {/* FAQ - answers always in the HTML */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-8">
            Frequently asked questions
          </h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-line bg-surface p-5"
              >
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

      {/* CTA */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold">
            Don&apos;t take our guarantee on trust. Test it.
          </h2>
          <p className="text-soft mt-4 max-w-2xl mx-auto">
            Tell us who you sell to. We build 10 verified leads to that brief
            for free. Call the numbers, run the emails through your own
            verifier, and judge for yourself.
          </p>
          <Link
            to="/SampleList"
            className="inline-block mt-8 px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
          >
            Get 10 free verified leads
          </Link>
        </div>
      </section>
      <RelatedGuides
        links={[
          { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
          { name: "Buy a custom B2B lead list", path: "/buy-b2b-lead-list" },
          { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
          { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
        ]}
      />
    </div>
  );
}
