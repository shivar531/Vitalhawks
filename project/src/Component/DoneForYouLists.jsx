import React from "react";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";
import RelatedGuides from "./RelatedGuides";

const faqs = [
  {
    q: "What exactly do I get?",
    a: "A finished, ready-to-dial list of the decision-makers you asked for — direct mobile numbers and verified work emails, deduped and formatted for your CRM. No platform to log into, no credits to spend, no cleaning up afterwards. You brief us, we hand you the list.",
  },
  {
    q: "How is this different from a data tool like Apollo or Lusha?",
    a: "Tools are self-serve — your reps still do the searching, exporting, and cleaning, and you pay per seat whether they use it or not. VitalHawks is done-for-you: a person builds and human-verifies your list to the brief, so your team never touches the research at all. See our Apollo alternative page for the full comparison.",
  },
  {
    q: "How fast can we get a list?",
    a: "Send us your brief and we deliver up to 2,000 fresh contacts a day: 1,000 leads within a day, 5,000 in about 3 days and 10,000 in about 5 days. Every contact is researched fresh for your order, not pulled from an old database.",
  },
  {
    q: "What if some of the contacts are wrong?",
    a: "Every list comes with a 100% accuracy guarantee: on paid plans, any direct mobile number that turns out to be wrong is replaced free within 48 hours. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
  },
  {
    q: "Which roles and industries do you cover?",
    a: "Any decision-maker role across any industry — founders, CXOs, and functional heads in SaaS, financial services, manufacturing, healthcare, real estate, logistics and more, for teams selling into the US, UK and UAE. You name the roles, industries and geography; we build to it.",
  },
  {
    q: "How is it priced?",
    a: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts, down to ₹24 a lead on bigger packs. No seat fees, no annual platform licence, no credits to burn — you pay for the finished contacts you receive. See our Pricing page for details.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. We build 10 verified leads to your exact criteria for free. Run the emails through your own verifier, check the people against your CRM, and decide for yourself before you pay anything.",
  },
  {
    q: "Is the data handled compliantly?",
    a: "US mobile numbers are scrubbed against the National Do Not Call Registry, we honor CCPA opt-out and deletion requests, and our practices are aligned with GDPR. See our Privacy Policy for full details.",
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

export default function DoneForYouLists() {
  useSeo({
    title: "Done-for-You B2B Lead Lists | Verified Direct Mobiles From ₹24",
    description:
      "Done-for-you B2B lead lists built around verified direct mobile numbers of decision-makers, with work emails. Wrong mobiles replaced free, US mobiles DNC-checked. From ₹24 a lead.",
    path: "/done-for-you-lead-lists",
    // FAQPage schema is rendered inline below so it is in the prerendered HTML
  });

  return (
    <div className="relative bg-[#050507] text-white overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.15),transparent_60%)]"></div>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <p className="text-xs tracking-[0.3em] text-purple-400 mb-4 uppercase">
          Done-for-you lists
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          Give your reps their
          <br />
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
            selling hours back.
          </span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          How many hours did your reps spend building lists last week instead of calling? Done-for-you prospect lists — direct mobile numbers and verified work
          emails, built to your ICP, with up to 2,000 fresh contacts delivered a day. Your
          team stops building lists and starts dialing.
        </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-left">
          <p className="text-xs tracking-[0.2em] text-purple-400 uppercase mb-2">
            Short answer
          </p>
          <p className="text-gray-300 text-sm leading-relaxed">
            A done-for-you lead list is a finished prospect file that a person
            builds and verifies for you, instead of your reps searching a data tool. VitalHawks builds each list around the direct mobile numbers of the decision-makers you name, for teams selling into the US, UK and UAE, human-verifies every mobile number and work email and charges ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. Every list carries a 100% accuracy guarantee: wrong mobile numbers are replaced free on paid plans, and US mobiles are checked against the National Do Not Call Registry. You can test 10 verified leads built to your
            brief for free before paying anything.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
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
      </section>

      {/* The gap */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Where your sales week actually goes
          </h2>
          <p className="text-gray-400 max-w-2xl mb-10">
            You hired reps to close, not to hunt for phone numbers. But most of
            an outbound team's week disappears before a single real conversation
            starts.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">
                Reps research instead of sell
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Hand-building a list means hours spent cross-checking LinkedIn,
                hunting for direct numbers, and guessing at email formats — time
                that never becomes a conversation.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">
                Bad numbers kill momentum
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Every wrong number and bounced email is a dial that goes
                nowhere. Dead data doesn't just waste minutes — it breaks the
                rhythm of the whole calling day.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold mb-2 text-purple-300">
                Tools still need a driver
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Self-serve databases and extensions still make your reps do the
                digging, exporting and cleaning. You pay for seats — and still
                hand the work back to the team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How done-for-you works */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
            You brief. We build. Your team dials.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-purple-300">
                What you send us
              </h3>
              <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
                <li>→ The roles you want to reach</li>
                <li>→ The industries and company profile</li>
                <li>→ The geography — a city, a state, or nationwide</li>
                <li>→ How many contacts, and how often</li>
              </ul>
              <p className="text-gray-500 text-sm leading-relaxed mt-4">
                One line is enough. No platform to learn, no credits to
                budget.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-purple-300">
                What lands in your inbox
              </h3>
              <ul className="text-gray-400 text-sm leading-relaxed space-y-2">
                <li>→ Direct mobile numbers on every contact</li>
                <li>→ US mobiles checked against the Do Not Call list</li>
                <li>→ Verified work emails, not guessed patterns</li>
                <li>→ Deduped and formatted for your CRM</li>
                <li>→ 100% accuracy guarantee — every wrong number replaced free</li>
              </ul>
              <p className="text-gray-500 text-sm leading-relaxed mt-4">
                A finished list your reps can import and start dialing the same
                day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-sm tracking-[0.2em] text-purple-400 uppercase mb-4">
            Time back on the phones
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6 max-w-3xl">
            A five-person team can lose 50+ hours a week to list-building. That's
            a full role, spent not selling.
          </h2>
          <p className="text-gray-400 max-w-3xl mb-8 leading-relaxed">
            When a rep hand-builds even 20 verified contacts a day, the
            research, cross-checking and dead-number dialing quietly eats two to
            three hours. Across a team, that's the better part of a full-time
            role spent on admin instead of pipeline. Done-for-you lists hand that
            time straight back — and when a leading marketplace needed
            volume, we delivered 500–600 human-verified contacts every working day
            for three straight weeks, with no drop in accuracy from day one to
            day twenty-one.
          </p>

          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">
                2,000
              </p>
              <p className="text-xs text-gray-500 mt-1">fresh contacts delivered a day</p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">100%</p>
              <p className="text-xs text-gray-500 mt-1">
                accuracy guarantee — every wrong number replaced free
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">Zero</p>
              <p className="text-xs text-gray-500 mt-1">
                seats or credits to manage
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-2xl font-semibold text-purple-300">Direct</p>
              <p className="text-xs text-gray-500 mt-1">
                mobiles on every contact
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
            Common questions
          </h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-white/10 bg-white/5"
              >
                <summary className="w-full flex items-center justify-between text-left px-5 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="font-medium">{f.q}</span>
                  <span className="text-purple-400 text-xl shrink-0 ml-4 group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                {/* Answer is always in the HTML (visible to Google and AI crawlers) */}
                <p className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#0b0b12] to-[#0a0a10] p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(120,80,255,0.12),transparent_60%)]"></div>
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl font-light text-gray-200 leading-tight">
              Would it be a bad idea to hand us one list and see what your team does with the time?
            </h2>
            <p className="mt-2 text-gray-400 text-base leading-relaxed">
              Tell us your target and get 10 verified leads built to it for
              free — before you pay anything.
            </p>
          </div>
          <div className="relative z-10 mt-2 md:mt-0 shrink-0">
            <Link
              to="/SampleList"
              className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-md hover:scale-105 transition"
            >
              Get 10 free verified leads
            </Link>
          </div>
        </div>
      </section>
      <RelatedGuides
        links={[
          { name: "Buy a custom B2B lead list", path: "/buy-b2b-lead-list" },
          { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
          { name: "Fiverr lead list vs data provider", path: "/fiverr-lead-list-vs-data-provider" },
          { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
          { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
          { name: "Lead generation & appointment setting", path: "/lead-generation" },
          { name: "Lead lists for agencies", path: "/lead-lists-for-agencies" },
        ]}
      />
    </div>
  );
}
