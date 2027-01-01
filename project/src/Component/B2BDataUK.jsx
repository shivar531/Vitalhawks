import React from "react";
import SixLayerTag from "./SixLayerTag";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

// Answer-first page for buyers of UK B2B prospect data.
// FAQ answers are always in the HTML and FAQPage JSON-LD is rendered inline,
// so both are in the prerendered page that Google and AI crawlers read.

const faqs = [
  {
    q: "Do your lists include direct mobile numbers?",
    a: "Yes. VitalHawks is a mobile-number focused company: every lead is built around the decision-maker's direct mobile number, verified by our team, with their work email alongside.",
  },
  {
    q: "What happens if a mobile number is wrong?",
    a: "On paid plans, any direct mobile number that turns out to be wrong is replaced free.",
  },
  {
    q: "Are your UK mobile numbers checked against TPS and CTPS?",
    a: "Yes. UK mobile numbers are checked against the Telephone Preference Service (TPS) and the Corporate Telephone Preference Service (CTPS) before delivery. Both registers change over time, so screen again before you call if you use the list later.",
  },
  {
    q: "Can I cold call UK mobile numbers?",
    a: "Live sales calls in the UK fall under PECR. You should not make a live marketing call to a number registered on TPS (individuals, sole traders and some partnerships) or CTPS (companies) unless that person has told you they are happy to get your calls, and the ICO expects you to check numbers against both registers before you call, even on a bought list. A screen more than 28 days old can miss new registrations. Automated or recorded marketing calls need prior consent. This is general information, not legal advice.",
  },
  {
    q: "Where can I buy a verified B2B contact list for the UK?",
    a: "You can subscribe to a B2B database and search it yourself, hire a freelancer, or have a list built to your criteria. VitalHawks builds custom UK lists: you tell us the industry, company size, region and job titles, we build the list from scratch and verify every direct mobile number and work email before delivery.",
  },
  {
    q: "How much does a UK B2B lead list cost?",
    a: "VitalHawks charges $0.40 per verified lead (down to $0.36 on 10,000 leads). There are no seats, no annual contract and no credits to manage. You can test 10 free verified leads first.",
  },
  {
    q: "How accurate is the data?",
    a: "Every direct mobile number and work email is verified by our team before it reaches you, and every list comes with a 100% accuracy guarantee: every wrong number is replaced free within 48 hours. Emails decay over time as people change jobs, so we recommend using a list soon after delivery.",
  },
  {
    q: "Can I target one UK region or city?",
    a: "Yes. The list is built to your criteria, so you can ask for London only, a region such as the North West or Scotland, or the whole UK, filtered by industry, company size and job titles.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. We build 10 verified leads to your exact criteria for free. Run the emails through your own verifier, check the people against your CRM, and decide for yourself.",
  },
  {
    q: "Do you also build lists for the US and UAE?",
    a: "Yes. VitalHawks builds custom B2B lead lists for sales teams selling into the US, UK and UAE, at the same $0.40 per verified lead (down to $0.36 on 10,000 leads).",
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
  ["How you get the list", "Search and export it yourself", "Built for you to your criteria"],
  ["Pricing model", "Seats or credits, often an annual contract", "$0.40 per verified lead (down to $0.36 on 10,000 leads)"],
  ["Direct mobile numbers", "Extra credits per phone reveal", "On every lead, verified by our team"],
  ["Who checks the data", "Automated checks", "Every direct mobile and work email verified by our team"],
  ["UK focus", "The UK is one market inside a large database", "Built only for the UK market you name"],
  ["Test before paying", "Demo or limited trial credits", "10 free verified leads to your criteria"],
  ["What you keep", "Access usually ends with the subscription", "The file is yours"],
];

export default function B2BDataUK() {
  useSeo({
    title: "UK B2B Lead Lists, TPS/CTPS-Checked Mobiles | VitalHawks",
    description:
      "Custom UK B2B lists built around verified direct mobile numbers of decision-makers, checked against TPS and CTPS, with work emails. $0.40 a lead, 10 free leads.",
    path: "/b2b-data-uk",
  });

  return (
    <div className="relative bg-page text-ink overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero + short answer */}
      <section className="on-plum hero-band relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 text-center">
          UK B2B data
        </p>
        <h1 className="text-4xl sm:text-5xl font-semibold leading-tight text-center">
          Custom B2B lead lists for the{" "}
          <span className="">
            UK
          </span>
        </h1>

        <div className="mt-8 rounded-2xl border border-line bg-surface p-6">
          <p className="text-sm text-accent mb-2">
            Short answer
          </p>
          <p className="text-ink text-lg leading-relaxed">
            VitalHawks builds B2B prospect lists for teams selling into the UK.
            You tell us the industry, company size, region and job titles; we build the list from scratch around each decision-maker's direct mobile number and verify every mobile and work email, backed by a 100% accuracy guarantee. UK mobiles are checked against TPS and CTPS before delivery, and every wrong mobile number is replaced free within 48 hours on paid plans. It costs $0.40 per verified lead (down to $0.36 on 10,000 leads), with no seats or annual contract, and you can
            test 10 free verified leads first.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/SampleList"
            className="px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
          >
            Get 10 free verified UK leads
          </Link>
          <Link to="/Pricing" className="text-sm text-accent underline">
            See pricing
          </Link>
        </div>
      </section>

      {/* Who it's for */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-4">
            When a custom UK list makes more sense than a database
          </h2>
          <p className="text-soft leading-relaxed mb-4">
            How many of the UK numbers your team dialled last month reached the
            person you wanted? If the honest answer is &quot;not many&quot;, it
            is probably not your reps. It is the list.
          </p>
          <p className="text-soft leading-relaxed mb-4">
            UK data platforms are built for teams that prospect every day across
            many markets and can justify seats on an annual contract. If you are
            a small team, an agency, or a company testing the UK as a new
            market, you often need one well-defined list rather than a platform
            licence.
          </p>
          <p className="text-soft leading-relaxed">
            A custom list gives you exactly the companies and roles you named,
            verified by our team before delivery, and you pay only for the leads
            you get. People change jobs often, so we build each list fresh for
            your brief instead of exporting old records.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-8">How it works</h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <li className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">1. Tell us who you sell to</h3>
              <p className="text-soft text-sm leading-relaxed">
                Industry, company size, region (London, a UK region, or the
                whole UK) and the job titles you want to reach.
              </p>
            </li>
            <li className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">2. Test 10 free leads</h3>
              <p className="text-soft text-sm leading-relaxed">
                We build 10 verified leads to that brief. Check them with your
                own verifier and against your CRM.
              </p>
            </li>
            <li className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">3. Get the full list</h3>
              <p className="text-soft text-sm leading-relaxed">
                If the sample holds up, we build the full list at $0.40 per verified lead (down to $0.36 on 10,000 leads). The file is yours.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* Comparison */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-6">
            UK database subscription vs a custom UK list
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border border-line">
              <thead className="bg-surface">
                <tr>
                  <th className="p-3"> </th>
                  <th className="p-3 text-accent">VitalHawks custom list</th>
                  <th className="p-3">Typical database subscription</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, db, vh]) => (
                  <tr key={label} className="border-t border-line">
                    <th className="p-3 font-medium text-ink">{label}</th>
                    <td className="p-3 text-ink">{vh}</td>
                    <td className="p-3 text-soft">{db}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-mute text-sm mt-4">
            Comparing specific tools? See our{" "}
            <Link to="/cognism-alternative" className="underline">Cognism</Link>,{" "}
            <Link to="/apollo-alternative" className="underline">Apollo</Link>,{" "}
            <Link to="/zoominfo-alternative" className="underline">ZoomInfo</Link> and{" "}
            <Link to="/lusha-alternative" className="underline">Lusha</Link> alternative pages.
          </p>
        </div>
      </section>

      {/* UK calling rules */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-6">
            Can I cold call UK mobile numbers?
          </h2>
          <p className="text-soft leading-relaxed mb-4">
            Are you worried that one call to the wrong number could cost more
            than the whole list? In the UK, live sales calls fall under the
            Privacy and Electronic Communications Regulations (PECR). You should
            not make a live marketing call to a number registered on the
            Telephone Preference Service (TPS), which covers individuals, sole
            traders and some partnerships, or on the Corporate Telephone
            Preference Service (CTPS), which covers companies, unless that
            person has told you they are happy to get your calls.
          </p>
          <p className="text-soft leading-relaxed mb-4">
            The ICO expects you to check numbers against both registers before
            you call, even on a list you bought. A new registration can take up
            to 28 days to become active, so a screen older than that can miss
            it. Automated or recorded marketing calls need the person's prior
            consent.
          </p>
          <p className="text-soft leading-relaxed mb-4">
            Every UK mobile number on a VitalHawks list is checked against TPS
            and CTPS before delivery. If you call from the list weeks later,
            screen it again first, because both registers change.
          </p>
          <p className="text-soft leading-relaxed mb-4">
            Does your team call other countries too? Compare the{" "}
            <Link to="/b2b-cold-calling-mobile-rules" className="text-accent underline underline-offset-4">cold calling rules in India, the US, UK and UAE</Link>.
          </p>
          <p className="text-mute text-sm">
            General information, not legal advice. See the{" "}
            <a
              href="https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-direct-marketing-using-live-calls/how-do-we-comply-with-the-rules-on-live-marketing-calls/"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="underline"
            >
              ICO's guidance on live marketing calls
            </a>{" "}
            for the full rules.
          </p>
        </div>
      </section>

      {/* Before you buy */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-6">
            What to check before you buy any UK list
          </h2>
          <ul className="text-soft leading-relaxed space-y-3">
            <li className="tick">Ask how and when the mobile numbers and emails were verified. "Verified" with no date means little.</li>
            <li className="tick">Call a few of the sample mobile numbers yourself before paying.</li>
            <li className="tick">Ask for a sample built to your own criteria, not a ready-made demo file.</li>
            <li className="tick">Run the sample through your own email verifier before paying.</li>
            <li className="tick">Check a few people on LinkedIn: are they still in that role, at that company, in the UK?</li>
            <li className="tick">Ask whether the mobile numbers were screened against TPS and CTPS, and when.</li>
            <li className="tick">Check your own legal basis for contacting UK business prospects before you send.</li>
            <li className="tick">Confirm you own the file, with no seat or renewal attached.</li>
          </ul>
        </div>
      </section>

      {/* FAQ - answers always in the HTML */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl font-semibold mb-8">Common questions</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-line bg-surface"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between px-5 py-4">
                  <h3 className="font-medium text-base">{f.q}</h3>
                  <span className="text-accent text-xl shrink-0 ml-4 group-open:rotate-45 transition">+</span>
                </summary>
                <p className="px-5 pb-5 text-soft text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="text-mute text-sm mt-6">
            Selling into the Gulf too? See{" "}
            <Link to="/b2b-data-uae" className="underline">custom B2B lead lists for the UAE</Link>{" "}
            and{" "}
            <Link to="/b2b-data-saudi-arabia" className="underline">business contacts in Saudi Arabia</Link>.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="rounded-2xl border border-line on-plum bg-plum p-6 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl md:text-3xl text-ink">
              Would it be a bad idea to test it on your own UK market first?
            </h2>
            <p className="mt-2 text-soft">
              Tell us who you sell to in the UK. We'll build 10 verified leads
              for free, so you can judge the data before you pay anything.
            </p>
          </div>
          <Link
            to="/SampleList"
            className="shrink-0 px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
          >
            Get 10 free leads
          </Link>
        </div>
      </section>
      <RelatedGuides
        links={[
          { name: "UAE B2B lead lists", path: "/b2b-data-uae" },
          { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
          { name: "Buy a custom B2B lead list", path: "/buy-b2b-lead-list" },
          { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
        ]}
      />
    </div>
  );
}
