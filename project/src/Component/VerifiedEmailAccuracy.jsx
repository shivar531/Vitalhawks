import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

// Route: /verified-email-accuracy
// Query targets: "verified mobile numbers B2B", "verified email accuracy", "what does 95% data accuracy mean",
// "reasonable bounce rate from a paid data provider", "how to test a B2B email list",
// "why do verified emails bounce".
// Facts used only from the confirmed offer: mobile-number-focused custom lists built to
// criteria (direct mobiles + work emails, confirmed by Shiva 11 Dec 2026), checked by hand, 95% accuracy at delivery, $1.25 per verified lead on the 3,000-lead
// plan, 10 free verified leads first. Shiva confirmed 11 Dec 2026: wrong mobiles are
// replaced free and US mobiles are scrubbed against the National Do Not Call Registry.
// No bounce-rate guarantee, refund, delivery-time or other compliance claims. Outside numbers are cited by name + link + date.

const TITLE =
  "What 95% Verified Accuracy Means for Mobile Numbers and Emails | VitalHawks";
const DESCRIPTION =
  "What 'verified' and '95% accuracy' mean for direct mobile numbers and work emails, why contacts go stale after delivery, what bounce rate to expect, and a 5-step test for any list. 10 free verified leads to try.";

const APOLLO_URL =
  "https://www.apollo.io/insights/whats-a-reasonable-benchmark-for-email-bounce-rates-when-using-a-paid-data-provider";
const LUSHA_URL = "https://www.lusha.com/blog/b2b-data-decay/";
const APOLLO_PHONE_URL =
  "https://www.apollo.io/insights/purchasing-leads-with-phone-numbers-contact-data-for-outbound";
const SKIPCALL_URL = "https://skipcall.io/en/blog/cold-call-connect-rate-benchmarks";

const faqs = [
  {
    q: "What does 95% accuracy at delivery mean?",
    a: "It means that on the day VitalHawks hands over your list, at least 95 out of every 100 contacts were checked by hand: the direct mobile number and work email belong to the right person, at the right company, in the right role. It is a measure of the list when it reaches you, not a promise about how the list will look months later, because people change jobs.",
  },
  {
    q: "Do VitalHawks lists include mobile numbers?",
    a: "Yes. VitalHawks is built around direct mobile numbers of decision-makers, with verified work emails alongside, so your reps can call first and email second. Every contact is checked by hand before delivery.",
  },
  {
    q: "What if a mobile number turns out to be wrong?",
    a: "Tell us and we replace that mobile number free. You should not pay for a number that does not reach the person you asked for.",
  },
  {
    q: "Are US mobile numbers checked against the Do Not Call list?",
    a: "Yes. Every US mobile number is scrubbed against the National Do Not Call Registry before your list is delivered.",
  },
  {
    q: "What is the difference between a 'verified' email and a hand-verified one?",
    a: "Many tools call an email 'verified' when an automated check says the mailbox accepts mail. That does not tell you whether the person still works there or holds the title you want. Hand verification adds a person checking that the contact, the company and the role match your brief before the email goes on your list.",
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
    q: "What connect rate should I expect from a list of mobile numbers?",
    a: "There is no single right number, because it depends on who you call, when, and how many times. As a third-party yardstick, Apollo (September 2026, citing SkipCall) puts connect rates on generic B2B databases at 8-12%. VitalHawks does not publish or promise a connect rate. Dial 10-20 numbers from the free sample, count how many times the right person answers, and compare that with the same test on any other provider.",
  },
  {
    q: "How do I test the 10 free leads?",
    a: "Call five of the mobile numbers and see if the right person picks up, run the emails through your own verifier, send a small test batch from a warmed-up mailbox, check five contacts on LinkedIn for the right person and title, and note any bounces. Then compare the result with any other provider you are considering.",
  },
  {
    q: "How much does a hand-verified list cost?",
    a: "$1.25 per verified lead on the 3,000-lead plan. There are no seats, credits or annual contract, and you keep the file.",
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
    hand: "Direct mobile checked by hand against the person on your brief",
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
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      {/* Hero + short answer */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-12">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase text-center">
          Data accuracy, explained
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold leading-tight text-center">
          What does &quot;95% verified accuracy&quot; mean for mobile numbers and emails{" "}
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
            (and how do you test it?)
          </span>
        </h1>
        <p className="mt-6 text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed text-center">
          If your last &quot;verified&quot; list still bounced, who paid for it: the vendor, or your domain?
        </p>

        <div className="mt-10 rounded-2xl border border-purple-500/30 bg-purple-500/5 p-6 sm:p-8">
          <p className="text-sm uppercase tracking-[0.2em] text-purple-300 mb-3">
            Short answer
          </p>
          <p className="text-gray-200 text-lg leading-relaxed">
            At VitalHawks, 95% accuracy at delivery means that when your list
            reaches you, at least 95 of every 100 contacts were checked by hand:
            the direct mobile number and work email match the right person,
            company and title. It is not
            a promise that nobody will change jobs later, so the honest way to
            judge any provider is to test a sample yourself. If a mobile turns
            out to be wrong, we replace it free, and US mobiles are scrubbed
            against the National Do Not Call Registry before delivery.
          </p>
          <p className="text-gray-400 mt-4 leading-relaxed">
            We build custom B2B lead lists around direct mobile numbers, with
            verified work emails, for teams selling into the US, UK and UAE at $1.25 per verified lead on the 3,000-lead plan. Get 10
            verified leads built to your criteria for free, run them through
            your own checks, and decide for yourself.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/SampleList"
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition"
            >
              Get 10 free verified leads
            </Link>
            <Link
              to="/Pricing"
              className="px-6 py-3 rounded-lg border border-white/20 text-white text-sm font-medium hover:bg-white/5 transition"
            >
              See pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Verified vs hand-verified */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-3">
            &quot;Verified&quot; vs hand-verified: not the same check
          </h2>
          <p className="text-gray-400 mb-8 max-w-3xl">
            Most tools mark an email &quot;verified&quot; when a server says the
            mailbox exists, and a mobile &quot;valid&quot; when the number format checks out. That is useful, but it cannot tell you whether the
            person still works there or answers that phone.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-sm text-left">
              <thead className="bg-white/5 text-gray-300">
                <tr>
                  <th className="p-4 font-medium"> </th>
                  <th className="p-4 font-medium">Automated check only</th>
                  <th className="p-4 font-medium text-purple-300">
                    Hand-verified (VitalHawks)
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-t border-white/10">
                    <th scope="row" className="p-4 font-medium text-gray-200">
                      {r.label}
                    </th>
                    <td className="p-4 text-gray-400">{r.auto}</td>
                    <td className="p-4 text-gray-200">{r.hand}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-400 mt-8 leading-relaxed max-w-3xl">
            I started VitalHawks after years around B2B contact data, watching
            good sales teams dial numbers that went nowhere and send to emails
            marked &quot;verified&quot; that still bounced. Their reps and domains
            paid the price, not the data vendor. That is why every mobile number
            and email on our lists is checked by a person before it reaches you.
          </p>
        </div>
      </section>

      {/* Bounce benchmark + decay */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
            What bounce rate should you expect from a bought list?
          </h2>
          <p className="text-gray-300 leading-relaxed max-w-3xl">
            A commonly cited benchmark is a total bounce rate under 2%, with
            hard bounces ideally below 1% (
            <a
              href={APOLLO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-300 underline"
            >
              Apollo, April 2026
            </a>
            ). Use it as a yardstick when you test any provider&apos;s sample,
            ours included. We don&apos;t promise a bounce-rate number; we ask
            you to measure it on your own sends.
          </p>

          <h3 className="text-xl font-semibold mt-10 mb-3 text-gray-100">
            Why accurate mobile numbers and emails still go stale
          </h3>
          <p className="text-gray-300 leading-relaxed max-w-3xl">
            People move. Lusha&apos;s own measurement found that roughly 12% of
            US VP and C-suite sales leaders in its database changed company
            within 12 months (
            <a
              href={LUSHA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-300 underline"
            >
              Lusha, B2B data decay, updated December 2026
            </a>
            ). That is why we state accuracy at delivery. Send to a new list
            soon after you get it, and re-check an older list before you use it
            again.
          </p>
        </div>
      </section>

      {/* Mobile connect test */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
            How to test mobile numbers before you buy
          </h2>
          <p className="text-gray-300 leading-relaxed max-w-3xl">
            Email accuracy shows up in bounce reports. Mobile accuracy only
            shows up when someone dials. So measure it the way your reps will
            feel it: how often does the right person pick up?
          </p>
          <ol className="mt-6 space-y-3 text-gray-300 leading-relaxed max-w-3xl list-decimal pl-5">
            <li>
              Dial 10-20 numbers from the sample over a day or two, at normal
              calling hours for the contact&apos;s time zone.
            </li>
            <li>
              Sort every call into one of four outcomes: right person answered,
              voicemail of the right person, switchboard or gatekeeper, wrong
              person or dead number.
            </li>
            <li>
              Your connect rate is right-person answers divided by numbers
              dialed. Wrong or dead numbers are the real accuracy problem; a
              voicemail with the right name is still a good number.
            </li>
            <li>
              Work out cost per connected conversation: what you paid for the
              list divided by right-person conversations. A cheaper list that
              mostly reaches switchboards can cost more per conversation.
            </li>
          </ol>
          <p className="text-gray-400 mt-6 leading-relaxed max-w-3xl">
            For a third-party yardstick, Apollo puts connect rates on generic
            B2B databases at 8-12% (
            <a
              href={APOLLO_PHONE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-300 underline"
            >
              Apollo, September 2026
            </a>
            , citing{" "}
            <a
              href={SKIPCALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-300 underline"
            >
              SkipCall
            </a>
            ). We don&apos;t publish a connect-rate promise. Run the test on our
            10 free leads and on any other provider&apos;s sample, and let the
            numbers decide. If a mobile on your list turns out to be wrong, we
            replace it free. For the difference between direct dials, mobiles
            and switchboards, see{" "}
            <Link to="/direct-dial-vs-mobile" className="text-purple-300 underline">
              direct dial vs mobile number
            </Link>
            .
          </p>
        </div>
      </section>

      {/* 4-step test */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-8">
            How to test any list in 5 steps (start with our 10 free leads)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {steps.map((s, i) => (
              <div
                key={s.t}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <p className="text-purple-300 text-sm mb-2">Step {i + 1}</p>
                <h3 className="font-semibold mb-2 text-gray-100">{s.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-400 mt-8">
            Comparing providers? See{" "}
            <Link to="/custom-lead-list-vs-database" className="text-purple-300 underline">
              custom list vs database subscription
            </Link>
            ,{" "}
            <Link to="/apollo-alternative" className="text-purple-300 underline">
              Apollo alternative
            </Link>
            ,{" "}
            <Link to="/uplead-alternative" className="text-purple-300 underline">
              UpLead alternative
            </Link>
            ,{" "}
            <Link to="/zoominfo-alternative" className="text-purple-300 underline">
              ZoomInfo alternative
            </Link>{" "}
            and{" "}
            <Link to="/done-for-you-lead-lists" className="text-purple-300 underline">
              done-for-you lead lists
            </Link>
            .
          </p>
        </div>
      </section>

      {/* FAQ - answers always in the HTML */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-8">
            Frequently asked questions
          </h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-white/10 bg-white/5 p-5"
              >
                <summary className="cursor-pointer font-medium text-gray-100 list-none flex justify-between gap-4">
                  {f.q}
                  <span className="text-purple-300 group-open:rotate-45 transition">+</span>
                </summary>
                <p className="mt-3 text-gray-400 text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold">
            Don&apos;t take our 95% on trust. Test it.
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Tell us who you sell to. We build 10 verified leads to that brief
            for free. Call the numbers, run the emails through your own
            verifier, and judge for yourself.
          </p>
          <Link
            to="/SampleList"
            className="inline-block mt-8 px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition"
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
