import React from "react";
import { Link } from "react-router-dom";
import SixLayerTag from "./SixLayerTag";
import NumberTypeCheck from "./NumberTypeCheck";
import useSeo from "../utils/useSeo";

// Business contact number (the person's mobile) vs landline number.
// "Direct dial" and "direct number" always mean the business contact here,
// never a desk phone. The address stays /direct-dial-vs-mobile for Google.

const faqs = [
  {
    q: "What is the difference between a business contact number and a landline number?",
    a: "A direct business contact number is the mobile number of one person, so it rings wherever that person is working. A landline number is fixed to an office or a desk, so it can only ring in that one place.",
  },
  {
    q: "Is a direct dial the same as a direct business contact?",
    a: "With VitalHawks, yes. When our team says direct dial, direct number or direct business contact, we mean the person's own mobile number. Some sellers use direct dial for a desk phone, so ask which one you are paying for.",
  },
  {
    q: "What is the difference between a main number and a direct number?",
    a: "A main number belongs to the company and is the same for everybody who works there. A direct number belongs to one person. If ten people on your list have the same number, it is most likely the main number.",
  },
  {
    q: "How do I know if a number is landline or mobile in India?",
    a: "An Indian mobile number has 10 digits and starts with 6, 7, 8 or 9. A landline starts with a city code, such as 011 for Delhi or 022 for Mumbai. Be careful with Bangalore (080) and Ahmedabad (079): without the first zero, their landlines also start with 8 and 7.",
  },
  {
    q: "Does VitalHawks provide landline numbers?",
    a: "Our lists are built around direct business contacts: the mobile number of the person you asked for, with the work email next to it. You do not pay us for a landline number.",
  },
  {
    q: "Can a mobile number still be wrong?",
    a: "Yes. The person may have changed jobs, or the number may belong to someone else with the same name. That is why every contact goes through 6 layers of verification. On paid plans, our team replaces a wrong number free within 48 hours.",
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

const compare = [
  ["Who does it belong to?", "One person", "An office, or one desk in it"],
  ["Where does it ring?", "Wherever the person is working", "Only in that office"],
  ["When they travel or work from home", "It still reaches them", "It rings on an empty desk"],
  ["When they change jobs", "The number usually goes with them, so the company name needs a fresh check", "The number stays, and the next person gets your call"],
  ["Can you send a message after the call?", "Yes, where the rules of that country allow it", "Usually not"],
];

const formats = [
  ["India", "10 digits, starting with 6, 7, 8 or 9", "A city code first: 011 Delhi, 022 Mumbai, 080 Bangalore"],
  ["United Kingdom", "Starts with 07, or +44 7", "Starts with 01 or 02"],
  ["United Arab Emirates", "Starts with 05, or +971 5", "An area code first: 02 Abu Dhabi, 04 Dubai"],
  ["United States", "Looks the same as a landline", "Looks the same as a mobile. The seller has to tell you which one it is."],
];

const questions = [
  ["“When you say direct, whose phone rings?”", "You want to hear “the person's mobile”. If the answer is “their work phone”, ask how many of those are landlines."],
  ["“How many rows on my list have a mobile number?”", "Ask for the count before you pay, not the total number of contacts. A list can have a phone number on every row and very few mobiles."],
  ["“What happens when a number is wrong?”", "Ask how you report it, how long the replacement takes and who pays for it."],
];

const wrap = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14";
const h2 = "text-3xl sm:text-4xl font-semibold mb-4 max-w-3xl";
const a = "text-accent underline underline-offset-4";

export default function DirectDialVsMobile() {
  useSeo({
    title: "Business Contact Number vs Landline Number | VitalHawks",
    description:
      "A direct business contact rings the person. A landline rings a desk. See the difference, and check free how many landline numbers are on your list.",
    path: "/direct-dial-vs-mobile",
  });

  return (
    <div className="relative bg-page text-ink overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="on-plum bg-plum relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-16 text-center">
          <SixLayerTag />
          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight text-ink">
            Business contact number vs landline number: one rings the person, one rings a desk
          </h1>
          <p className="mt-6 text-soft text-lg leading-relaxed max-w-2xl mx-auto">
            Both can look the same on a list, and both can cost you the same. Only one goes with your buyer when they leave the office. Our team provides direct business contacts in India, the US, UK and UAE.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <a href="#check" className="inline-block px-6 py-3 rounded-lg bg-call hover:bg-call-deep font-medium">Check my list free</a>
            <Link to="/SampleList" className="inline-block px-6 py-3 rounded-lg border border-line text-ink">Get 10 business contacts free</Link>
          </div>
        </div>
      </section>

      {/* Meaning */}
      <section className="relative z-10">
        <div className={`${wrap} grid gap-10 md:grid-cols-2 md:gap-16`}>
          <div>
            <h2 className="text-3xl font-semibold mb-4">What is a direct business contact?</h2>
            <p className="text-lg leading-relaxed">
              It is the mobile number of the person you want to speak to. You may also hear it called a direct number or a direct dial. When our team uses any of these words, we mean the same thing: <strong>the phone that person carries</strong>.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold mb-4">What is a landline number?</h2>
            <p className="text-lg leading-relaxed">
              It is a phone number fixed to one place, such as an office or a desk. If nobody is sitting there, nobody answers. Some sellers call this “direct” too, which is how landlines end up on a list you bought for mobiles.
            </p>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="relative z-10 border-t border-line">
        <div className={wrap}>
          <h2 className={h2}>What changes when you have the person's number?</h2>
          <div className="mt-8 hidden md:block">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="py-4 pr-6 w-1/4"><span className="sr-only">Question</span></th>
                  <th scope="col" className="py-4 px-6 text-lg font-semibold text-accent bg-tint w-[37%]">Direct business contact (VitalHawks)</th>
                  <th scope="col" className="py-4 pl-6 text-lg font-semibold w-[37%]">Landline number</th>
                </tr>
              </thead>
              <tbody>
                {compare.map(([q, mobile, land]) => (
                  <tr key={q} className="border-b border-line align-top">
                    <th scope="row" className="py-5 pr-6 font-medium">{q}</th>
                    <td className="py-5 px-6 bg-tint">{mobile}</td>
                    <td className="py-5 pl-6 text-soft">{land}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 md:hidden divide-y divide-line border-y border-line">
            {compare.map(([q, mobile, land]) => (
              <div key={q} className="py-5">
                <p className="font-semibold">{q}</p>
                <p className="mt-2"><span className="text-accent font-medium">Business contact: </span>{mobile}</p>
                <p className="mt-1 text-soft"><span className="font-medium">Landline: </span>{land}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Checker */}
      <section id="check" className="relative z-10 border-t border-line bg-tint scroll-mt-20">
        <div className={wrap}>
          <h2 className={h2}>How many landline numbers are on the list you already bought?</h2>
          <p className="text-soft max-w-3xl mb-10 leading-relaxed">
            You paid for people. Paste the numbers here and see what you received.
          </p>
          <NumberTypeCheck />
        </div>
      </section>

      {/* India fact */}
      <section className="relative z-10">
        <div className={`${wrap} grid gap-8 md:grid-cols-[auto_1fr] md:gap-16 md:items-center`}>
          <p className="text-7xl sm:text-8xl font-semibold text-accent">23 to 1</p>
          <div>
            <h2 className="text-3xl font-semibold mb-4">India has about 23 mobile numbers for every landline</h2>
            <p className="text-lg leading-relaxed">
              The telecom regulator counted 1,157 million mobile numbers and 49 million landlines at the end of October 2026. So when a list for India is full of landlines, somebody took the easy numbers and left the hard work to your team.
            </p>
            <p className="mt-3 text-sm text-soft">
              Source: <a href="https://www.trai.gov.in/sites/default/files/2026-12/PR_No166of2026_0.pdf" target="_blank" rel="noopener noreferrer" className={a}>TRAI press release 166 of 2026</a>. SIM cards used inside machines are not counted.
            </p>
          </div>
        </div>
      </section>

      {/* Formats */}
      <section className="relative z-10 border-t border-line">
        <div className={wrap}>
          <h2 className={h2}>How can you tell if a number is a landline or a mobile?</h2>
          <p className="text-soft max-w-3xl mb-8 leading-relaxed">In India, the UK and the UAE, the first digits tell you. In the US they do not. Once you have the right number, check{" "}
            <Link to="/b2b-cold-calling-mobile-rules" className={a}>when your team can call in each country</Link>.</p>
          <dl className="divide-y divide-line border-y border-line">
            {formats.map(([country, mobile, land]) => (
              <div key={country} className="grid gap-2 md:grid-cols-[1fr_1.5fr_1.5fr] md:gap-10 py-6">
                <dt className="text-xl font-semibold">{country}</dt>
                <dd><span className="block text-sm text-accent font-medium">Mobile</span>{mobile}</dd>
                <dd className="text-soft"><span className="block text-sm font-medium">Landline</span>{land}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Questions */}
      <section className="relative z-10 border-t border-line bg-surface">
        <div className={wrap}>
          <h2 className={h2}>Three questions to ask before you pay for a contact list</h2>
          <p className="text-soft max-w-3xl mb-10 leading-relaxed">Ask these to every company you are comparing. Ask us too.</p>
          <ol className="space-y-10 max-w-3xl">
            {questions.map(([q, why], i) => (
              <li key={q} className="flex gap-6">
                <span aria-hidden="true" className="text-4xl font-semibold text-accent leading-none">{i + 1}</span>
                <div>
                  <h3 className="text-xl font-semibold">{q}</h3>
                  <p className="mt-2 text-soft leading-relaxed">{why}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-3xl leading-relaxed">
            Our answers: the person's mobile rings, we build the list around that number, and on paid plans we replace a wrong one free within 48 hours. See{" "}
            <Link to="/b2b-mobile-number-list" className={a}>what one business contact costs</Link> or{" "}
            <Link to="/mobile-number-providers-compared" className={a}>compare the providers</Link>.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-8">Direct number, main number, landline: your questions</h2>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="cursor-pointer list-none flex justify-between gap-6 text-lg font-medium">
                  {f.q}
                  <span aria-hidden="true" className="text-accent group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-soft leading-relaxed max-w-3xl">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="on-plum bg-plum relative z-10">
        <div className={`${wrap} text-center`}>
          <h2 className="text-3xl sm:text-4xl font-semibold text-ink">What if the next 10 numbers all belonged to people?</h2>
          <p className="mt-4 mb-8 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
            Tell us who you sell to. Our team sends 10 direct business contacts free. Call them and hear who answers.
          </p>
          <Link to="/SampleList" className="inline-block px-8 py-4 rounded-lg bg-call hover:bg-call-deep font-medium">Get 10 business contacts free</Link>
        </div>
      </section>
    </div>
  );
}
