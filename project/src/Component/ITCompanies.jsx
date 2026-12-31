import React from "react";
import WhoDecides from "./WhoDecides";
import WhenToCall from "./WhenToCall";
import FirstMinute from "./FirstMinute";
import SixLayerTag from "./SixLayerTag";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "What is in an IT services company list from VitalHawks?",
    a: "Direct mobile numbers of the decision-makers you name, with verified work emails alongside, at IT services firms, managed service providers (MSPs), system integrators and IT consulting companies in India, the US, UK and UAE. Every contact is built to your criteria and verified by our team before delivery, with a 100% accuracy guarantee: every wrong number replaced free.",
  },
  {
    q: "Which IT roles can you reach?",
    a: "Founders and managing directors, CTOs and heads of delivery, IT heads, practice and service-line heads, heads of alliances and partnerships, and procurement and vendor management heads. We build to the roles and seniority you need. For CIOs inside non-tech companies see our CIO database; for SaaS and cybersecurity companies see those pages.",
  },
  {
    q: "Which kinds of IT companies do you cover?",
    a: "IT services and consulting firms, managed service providers (MSPs), system integrators and value-added resellers, cloud and infrastructure services firms, and technology staffing companies - from the big names to the mid-sized firms most tools overlook.",
  },
  {
    q: "How much does an IT company list cost?",
    a: "₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. No seats, no subscription and no credits - you pay once and keep the file.",
  },
  {
    q: "Can I test the data before paying?",
    a: "Yes. We build 10 verified leads to your exact criteria for free. Call a few of the mobile numbers, run the emails through your own verifier and judge for yourself before you pay anything.",
  },
  {
    q: "Do you provide direct mobile numbers?",
    a: "Yes. VitalHawks is built around direct mobile numbers of decision-makers, with verified work emails alongside - which matters most with technology buyers, whose inboxes are full every morning.",
  },
  {
    q: "How fast can we get a list?",
    a: "Send us your brief and we research your list fresh for your order, not pulled from an old database. We deliver up to 2,000 contacts a day: 1,000 leads within a day, 5,000 in about 3 days and 10,000 in about 5 days.",
  },
  {
    q: "How accurate is the data?",
    a: "We give a 100% accuracy guarantee: every wrong number is replaced free within 48 hours. The free replacement covers every direct mobile number on paid plans. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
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

const related = [
  { to: "/saas-companies-database", label: "SaaS company database" },
  { to: "/cybersecurity-companies-database", label: "Cybersecurity company database" },
  { to: "/cio-database", label: "CIO database" },
  { to: "/sales-head-database", label: "Sales head database" },
  { to: "/done-for-you-lead-lists", label: "Done-for-you lead lists" },
  { to: "/apollo-alternative", label: "Apollo alternative" },
  { to: "/Pricing", label: "Pricing" },
];

export default function ITCompanies() {
  useSeo({
    title: "IT Services Company Database | Direct Mobiles",
    description:
      "Direct mobile numbers and verified work emails of decision-makers at IT services firms, MSPs and system integrators in India, the US, UK and UAE. Verified by our team, from ₹24 a lead. Get 10 free leads.",
    path: "/it-company-database",
  });


  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          IT & Technology
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
          IT services company database
          <br />
          <span className="">
            for Indian, US, UK & UAE sales teams.
          </span>
        </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
          How many CTOs and delivery heads did your team actually reach last
          month, and how many emails went unread?
        </p>

        <div className="mt-8 max-w-3xl mx-auto rounded-2xl border border-line bg-surface p-5 sm:p-6 text-left">
          <p className="text-sm text-accent mb-2">
            Short answer
          </p>
          <p className="text-soft text-base sm:text-lg leading-relaxed">
            VitalHawks builds custom lists of decision-makers at IT services
            firms, MSPs, system integrators and IT consultancies in India, the US, UK
            and UAE, led by their direct mobile numbers with verified work
            emails alongside. Every contact is verified by our team, with a 100% accuracy guarantee, at ₹29 per lead for India contacts and ₹36 (about $0.40) for international contacts. Every wrong number is replaced free on paid plans, and US mobiles are checked against the National Do Not Call Registry. Start with 10 free verified leads built to your criteria and
            judge them yourself.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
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
      </section>

      <WhenToCall
        layout="cards"
        title={"When does an IT services company start buying?"}
        intro={"IT services firms spend when projects arrive, and when they stop arriving. Both are good times to call."}
        heads={["What just happened", "What it puts pressure on", "What your team can ask"]}
        rows={[
          ["They won a large project", "People and tools are needed quickly.", "“Which skill is the hardest to find for this project?”"],
          ["A client asked for lower rates", "Margin.", "“Where does margin get lost between the quote and the delivery?”"],
          ["They opened an office in a new country", "Nobody there knows them yet.", "“Who is opening doors for you there today?”"],
          ["Engineers are waiting for their next project", "Salaries continue while billing has stopped.", "“How many people are between projects this month?”"],
        ]}
      />

      {/* The gap */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why tech decision-makers are hard to reach
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            It sounds like technology leaders are the most marketed-to people in B2B. Reaching them takes a real number, not another email into a full inbox.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Everyone has their email
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                A CTO's inbox receives dozens of pitches a day. A direct mobile
                number is the difference between being deleted and being
                answered.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Titles change every quarter
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                Tech teams restructure constantly. Databases go stale fast — the
                VP you're calling moved on two quarters ago.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">
                Beyond the big names
              </h3>
              <p className="text-soft text-sm leading-relaxed">
                The big tech names are well covered by every tool. The
                mid-sized IT firms most databases overlook are
                where we do the work.
              </p>
            </div>
          </div>
        </div>
      </section>

      <WhoDecides
        layout="rows"
        title={"Who decides in an IT services company?"}
        intro={"What you sell decides whether the answer is delivery, sales, HR or the founder."}
        cases={[
          ["Small IT firm", "Call the founder or CEO", "The founder still sells, delivers and approves.", "/ceo-database", "See our CEO and founder database"],
          ["Staffing and contract engineers", "Call the delivery head, then the talent acquisition head", "Delivery knows the skill needed. Talent acquisition signs up the supplier.", "/hr-director-database", "See our HR database"],
          ["Cloud, tools and licences", "Call the CTO or the practice head", "They choose what the engineers will work on.", "/cio-database", "See our CIO and IT head database"],
          ["Leads and partnerships", "Call the sales head or the alliances head", "They are responsible for next quarter's projects.", "/sales-head-database", "See our sales head database"],
        ]}
      />

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Roles and IT companies we cover</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Decision-maker roles
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">Founders and managing directors</li>
                <li className="tick">CTOs and heads of delivery</li>
                <li className="tick">IT heads and practice / service-line heads</li>
                <li className="tick">Heads of alliances and partnerships</li>
                <li className="tick">Procurement and vendor management heads</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">
                Sub-sectors we know
              </h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">IT services and consulting firms</li>
                <li className="tick">Managed service providers (MSPs)</li>
                <li className="tick">System integrators and value-added resellers</li>
                <li className="tick">Cloud and infrastructure services firms</li>
                <li className="tick">Technology staffing companies</li>
              </ul>
              <p className="mt-4 text-mute text-xs leading-relaxed">
                Selling to SaaS or security companies? See the{" "}
                <Link to="/saas-companies-database" className="text-accent underline">SaaS company database</Link>{" "}
                and{" "}
                <Link to="/cybersecurity-companies-database" className="text-accent underline">cybersecurity company database</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FirstMinute
        layout="columns"
        title={"How do you open a call with an IT services firm?"}
        intro={"They sell to businesses too, so they recognise a script. Ask about their own clients."}
        questions={[
          ["“Where do most of your new projects come from today?”", "The answer is often referrals or existing clients."],
          ["“What happens in the months when those slow down?”", "This is the question behind every quiet quarter."],
          ["“How long can the team wait for the next project?”", "Now you are talking about time, and time is what they bill."],
        ]}
      />

      {/* Proof */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-8 max-w-3xl">How soon can your team start calling IT companies?</h2>
          <p className="text-soft max-w-3xl mb-8 text-lg leading-relaxed">We usually deliver 2,000 contacts in 24 hours. Every one is verified by our team first.</p>

          <div className="flex flex-wrap gap-4">
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">100%</p>
              <p className="text-xs text-mute mt-1">
                accuracy guarantee — every wrong number replaced free
              </p>
            </div>
            <div className="px-6 py-4 rounded-xl bg-surface border border-line">
              <p className="text-2xl font-semibold text-accent">6 layers</p>
              <p className="text-xs text-mute mt-1">of verification before delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">IT company database: your questions answered</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-line bg-surface"
              >
                <summary className="w-full flex items-center justify-between text-left px-5 py-4 cursor-pointer list-none">
                  <span className="font-medium">{f.q}</span>
                  <span className="text-accent text-xl shrink-0 ml-4 group-open:rotate-45 transition">
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-soft text-sm leading-relaxed">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          />
        </div>
      </section>

      {/* Related lists */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-semibold mb-6">Related lists</h2>
          <div className="flex flex-wrap gap-3">
            {related.map((r) => (
              <Link
                key={r.to}
                to={r.to}
                className="px-4 py-2 rounded-lg border border-line bg-surface text-sm text-soft hover:border-line transition"
              >
                {r.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-line on-plum bg-plum p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">Which IT company is your next customer?</h2>
            <p className="mt-2 text-soft text-base leading-relaxed">
              Tell us your target. We build 10 verified leads to it for free, so your team can call them and judge the data before you pay anything.
            </p>
          </div>
          <div className="relative z-10 mt-2 md:mt-0 shrink-0">
            <Link
              to="/SampleList"
              className="inline-block px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
            >
              Get 10 free verified leads
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
