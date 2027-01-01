import React from "react";
import Objections from "./Objections";
import WhoDecides from "./WhoDecides";
import WhenToCall from "./WhenToCall";
import FirstMinute from "./FirstMinute";
import SixLayerTag from "./SixLayerTag";
import useSeo from "../utils/useSeo";
import { Link } from "react-router-dom";

const faqs = [
  {
    q: "Which sales roles can you reach?",
    a: "Sales heads, VPs of Sales, CROs, national and regional sales managers, sales and business-development directors, and founders who own the sales number. You define the seniority; we build to it.",
  },
  {
    q: "Can you filter sales leaders by industry and company size?",
    a: "Yes. Every list is custom-built around your ICP — industry, company size, revenue band, and geography. We can deliver sales heads at 200+ employee IT firms in Dallas, or BD heads at manufacturers in Michigan, or whatever your target is.",
  },
  {
    q: "Can you find companies that are hiring salespeople?",
    a: "Tell us the growth signals that matter to you, and our team will discuss what can be included for your market. Sales hiring is a good sign that a sales head has a target to meet.",
  },
  {
    q: "Who should I call in a company with several sales heads?",
    a: "Call the one who owns the region or product you can help with. We can give you the national head and the regional heads as separate contacts.",
  },
  {
    q: "Is a sales head the right buyer for a CRM?",
    a: "Usually with someone else. The sales head wants the result, and the sales operations or IT person checks how it will work.",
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
  { to: "/ceo-database", label: "CEO & founder contacts" },
  { to: "/cmo-database", label: "CMO & marketing head contacts" },
  { to: "/it-company-database", label: "IT company database" },
  { to: "/done-for-you-lead-lists", label: "Done-for-you lead lists" },
  { to: "/apollo-alternative", label: "Apollo alternative" },
  { to: "/Pricing", label: "Pricing" },
];

export default function SalesHeadDatabase() {
  // FAQPage schema is rendered inline below (not via useSeo) so it is in the prerendered HTML.
  useSeo({
    title: "Sales Head Database | Direct Mobiles of VPs of Sales & CROs",
    description:
      "Direct mobile numbers of sales heads, VPs of Sales and CROs in India, the US, UK and UAE, verified by our team. US mobiles DNC-checked. From ₹24 a lead.",
    path: "/sales-head-database",
  });

  return (
    <div className="relative bg-page text-ink overflow-hidden">

      {/* Hero */}
      <section className="on-plum hero-band relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-14 text-center">
        <div><SixLayerTag /></div>
        <p className="text-sm text-accent mb-4 ">
          Sales Head & VP Sales Contacts
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
            Sales head database for India, the US, UK and UAE, with direct mobile numbers
          </h1>

        <p className="mt-6 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
            Sales heads respect a good call because they ask their own team to make them every day.
          </p>

        <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-line bg-tint p-5 text-left">
          <p className="text-sm text-accent mb-2">Short answer</p>
          <p className="text-ink text-sm sm:text-base leading-relaxed">
              This is a list of sales directors, VPs of Sales, CROs and business heads, made for companies that sell to sales teams. Each contact has a direct mobile number and a work email. The price is ₹29 in India and ₹36 abroad, with no subscription. Your first 10 contacts are free.
            </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/SampleList"
            className="px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white text-sm font-medium transition"
          >
            Get 10 free verified leads
          </Link>
          <Link to="/Pricing" className="text-sm text-accent hover:text-ink underline underline-offset-4">
            See pricing
          </Link>
        </div>
      </section>

      <FirstMinute
        layout="list"
        title={"How do you sell to someone who sells for a living?"}
        intro={"A sales head knows every opening line. Be direct, and ask what they would ask."}
        questions={[
          ["“How is the team doing against this quarter's number?”", "They look at it every day, so the answer comes quickly."],
          ["“Where do you lose the deals you should have won?”", "A good sales head has an answer, and respects the question."],
          ["“What does one more quarter like that mean for the team?”", "Say nothing more until they reply. They would do the same."],
        ]}
      />

      {/* The gap */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-3">
            Why sales leaders are the hardest buyers to cold-pitch
          </h2>
          <p className="text-soft max-w-2xl mb-10">
            It seems like sales leaders run the exact playbook you are using, so they spot generic outreach the moment it lands.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">They screen harder than anyone</h3>
              <p className="text-soft text-sm leading-relaxed">
                Sales leaders live and breathe outbound. They recognise a templated cold email instantly, and it goes straight to trash.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">Title inflation</h3>
              <p className="text-soft text-sm leading-relaxed">
                VP Sales, Sales Head, CRO, National Sales Manager, Sales Director — generic databases blur seniority and you pitch the wrong level.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-semibold mb-2 text-accent">High mobility</h3>
              <p className="text-soft text-sm leading-relaxed">
                Sales leadership moves for the next quota and the next title. Six-month-old data is calling people who have already left — which is why every contact of ours is checked before delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      <WhenToCall
        layout="timeline"
        title={"Where is your sales head in the quarter?"}
        intro={"For a sales head, the week matters more than the month. The same call can be welcome in week two and a nuisance in week twelve."}
        heads={["When you call", "What the sales head is doing", "What your team can ask"]}
        rows={[
          ["First two weeks", "Setting targets and dividing accounts.", "“What has to be different this quarter for the team to hit its number?”"],
          ["Middle of the quarter", "Reviewing the pipeline, deal by deal.", "“At which stage do most deals get stuck?”"],
          ["Last two weeks", "Closing. There is little time for anything else.", "“Shall we speak in the first week of the new quarter?”"],
          ["Just after the quarter ends", "Explaining the result, good or bad.", "“What did the team run short of: leads, meetings or time?”"],
        ]}
      />

      <Objections
        title={"What do you say when a sales head tests you?"}
        intro={"They train people to handle objections, so they will try a few on you. Stay relaxed and ask the next question."}
        who="The sales head"
        pairs={[
          ["“Is this a cold call?”", "“It is. May I have thirty seconds, and then you decide?”"],
          ["“We do our own prospecting.”", "“How many selling hours does that take from the team every week?”"],
          ["“My team has enough leads.”", "“How many of them would your best salesperson choose to call?”"],
          ["“Send me a deck.”", "“I will. If your own team heard that on a call, what would you want them to ask next?”"],
        ]}
      />

      {/* Roles + sub-verticals */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Sales leaders and industries we cover</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">Sales roles we cover</h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">VPs of Sales and Sales Heads</li>
                <li className="tick">Chief Revenue Officers (CROs)</li>
                <li className="tick">National and regional sales managers</li>
                <li className="tick">Sales and business-development directors</li>
                <li className="tick">Inside sales and channel sales heads</li>
                <li className="tick">Founders who own the sales number</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
              <h3 className="font-semibold mb-4 text-accent">Where we find them</h3>
              <ul className="text-soft text-sm leading-relaxed space-y-2">
                <li className="tick">SaaS, technology and IT services</li>
                <li className="tick">Manufacturing and industrial</li>
                <li className="tick">BFSI, fintech and financial services</li>
                <li className="tick">Healthcare and pharma</li>
                <li className="tick">Real estate and infrastructure</li>
                <li className="tick">Mid-sized companies beyond the major cities</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <WhoDecides
        layout="bars"
        title={"Who decides on what a sales team buys?"}
        intro={"A tool, a training programme and a list of contacts can each have a different buyer in the same company."}
        cases={[
          ["CRM or sales software", "Call the sales head and the sales operations manager", "One wants the result. The other has to make it work every day."],
          ["Sales training", "Call the sales head, then the learning head", "The need comes from sales. The budget may sit with HR.", "/hr-director-database", "See our HR database"],
          ["Leads, data or appointments", "Call the sales head or the head of business development", "They feel a slow month first.", "/b2b-calling-data", "See our B2B calling data"],
          ["A company with no sales head", "Call the founder", "The founder is still the best salesperson there, and usually the busiest.", "/ceo-database", "See our CEO and founder database"],
        ]}
      />

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-10">Sales head database: your questions answered</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-xl border border-line bg-surface">
                <summary className="w-full flex items-center justify-between text-left px-5 py-4 cursor-pointer list-none">
                  <span className="font-medium">{f.q}</span>
                  <span className="text-accent text-xl shrink-0 ml-4 group-open:rotate-45 transition">+</span>
                </summary>
                <p className="px-5 pb-5 text-soft text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          />
          <p className="mt-8 text-soft">
            Price, delivery time, free replacement and payment are on our{" "}
            <Link to="/Pricing" className="text-accent underline">Pricing page</Link>.
          </p>
        </div>
      </section>

      {/* Related lists */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">Related lists</h2>
          <ul className="flex flex-wrap gap-3">
            {related.map((r) => (
              <li key={r.to}>
                <Link
                  to={r.to}
                  className="inline-block px-4 py-2 rounded-lg border border-line bg-surface text-sm text-soft hover:text-ink hover:border-line transition"
                >
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative rounded-2xl border border-line on-plum bg-plum p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-4xl text-ink leading-tight">Which sales head would you call before this quarter ends?</h2>
            <p className="mt-2 text-soft text-base leading-relaxed">
                Tell us which sales teams you help. Call 10 of their leaders this week, free.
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
