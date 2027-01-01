import React from "react";
import { Link } from "react-router-dom";
import SixLayerTag from "./SixLayerTag";
import useSeo from "../utils/useSeo";

// "Is cold calling legal in India / the US / UK / UAE", business calls only.
// General information, not legal advice. Sources read on 1 January 2027; each
// one is linked in the section that uses it. Recheck before changing a rule.

const SRC = {
  trai140: "https://trai.gov.in/sites/default/files/2026-07/PR_No91of2026.pdf",
  pib2025: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2102413",
  pib2026: "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2311989",
  tcccpr: "https://www.trai.gov.in/sites/default/files/2024-09/RegulationUcc19072018.pdf",
  ftc: "https://www.ftc.gov/business-guidance/resources/qa-telemarketers-sellers-about-dnc-provisions-tsr-0",
  fcc: "https://www.federalregister.gov/documents/2026/10/26/2026-21821/enhancing-the-ability-of-consumers-to-control-the-robocalls",
  ico: "https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/",
  uae: "https://uaelegislation.gov.ae/en/legislations/2519/download",
};

const faqs = [
  {
    q: "Is cold calling legal in India?",
    a: "Yes, when the company is registered as a sender with a telecom operator, calls from a 140-series number and respects each person's Do Not Disturb choice. TRAI does not allow sales calls from a normal 10-digit number.",
  },
  {
    q: "Do TRAI rules apply to B2B calls?",
    a: "Treat them as if they do. TRAI says the 140 series is for promotional calls by companies in any sector, and we found no exemption for business-to-business calls in its published rules.",
  },
  {
    q: "Can I make sales calls from my own mobile number in India?",
    a: "No. Since February 2025, TRAI does not allow normal 10-digit numbers to be used for telemarketing. For a first violation, an unregistered sender's outgoing calls are stopped for 15 days. For a repeat, all its numbers are disconnected for one year.",
  },
  {
    q: "What time can I make sales calls in India?",
    a: "Between 10 am and 9 pm. TRAI switches off promotional calls outside these hours for everyone, unless the person has chosen to receive them. People can also block more hours.",
  },
  {
    q: "Can I call someone who sent us an enquiry?",
    a: "In India, a written or digital enquiry lets you contact that person about it for seven days. Keep the enquiry, because you may have to show it.",
  },
  {
    q: "Is it legal to cold call a business mobile number in the UK?",
    a: "Yes, if the number is not on the TPS or CTPS register and the person has not asked you to stop. Check both registers, because a business contact can be on either one.",
  },
  {
    q: "Is cold calling legal in the UAE?",
    a: "Yes, for companies that are licensed in the UAE and have approval for telemarketing. Calls are allowed from 9 am to 6 pm, from a local number registered to the company, and never to a number on the Do Not Call register.",
  },
  {
    q: "Is a business contact list legal to buy?",
    a: "Buying a list and calling it are two different questions. Ask the seller where the contacts come from and which registers were checked. Then follow the calling rules of the country you call, because that duty stays with the company that makes the call.",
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

const indiaSteps = [
  ["Register your company as a sender", "Any telecom operator can do this for you. Airtel, Jio, Vi and BSNL all have a registration portal."],
  ["Get a 140-series number", "This is the number your sales calls go out from. TRAI has made it the rule for companies in every sector."],
  ["Let the operator check Do Not Disturb", "A person can block sales calls from some sectors or from all of them. Calls through the 140 series are checked against that choice."],
  ["Call between 10 am and 9 pm", "Outside these hours, sales calls are switched off for everyone who has not asked for them."],
  ["Tell the operator first if a machine makes the call", "Autodialers, recorded messages and AI voices have to be declared before you use them. Undeclared ones count as spam."],
];

const hours = [
  ["India", "#india", "10 am to 9 pm", "For companies registered with a telecom operator"],
  ["US", "#us", "8 am to 9 pm", "In the time zone of the person you call"],
  ["UK", "#uk", "9 am to 5:30 pm", "Our suggestion, not a law"],
  ["UAE", "#uae", "9 am to 6 pm", "For companies approved for telemarketing"],
];

const usRows = [
  ["A person dials and talks live", "No prior consent needed under the federal TCPA. Leave out mobiles on the Do Not Call Registry, because a mobile is often personal too."],
  ["An autodialer makes the call", "Prior consent. For a sales call, it has to be in writing."],
  ["AI voice or a recorded message", "Prior consent. For a sales call, it has to be in writing."],
];

const wrap = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14";
const h2 = "text-3xl sm:text-4xl font-semibold mb-4 max-w-3xl";
const a = "text-accent underline underline-offset-4";

const Source = ({ items }) => (
  <p className="mt-6 text-sm text-soft">
    Official source{items.length > 1 ? "s" : ""}:{" "}
    {items.map(([name, url], i) => (
      <React.Fragment key={url}>
        {i > 0 && ", "}
        <a href={url} target="_blank" rel="noopener noreferrer" className={a}>{name}</a>
      </React.Fragment>
    ))}
  </p>
);

export default function ColdCallingMobileRules() {
  useSeo({
    title: "Is B2B Cold Calling Legal? India, US, UK, UAE | VitalHawks",
    description:
      "Yes, if you follow each country's rules. India's 140-series and DND rules in plain words, plus the US, UK and UAE, and the calling hours in each.",
    path: "/b2b-cold-calling-mobile-rules",
  });

  return (
    <div className="relative bg-page text-ink overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="on-plum bg-plum relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-16">
          <SixLayerTag />
          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight text-ink max-w-4xl">
            Is B2B cold calling legal in India, the US, UK and UAE?
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-ink leading-relaxed max-w-3xl">
            Yes, in all four, when your team follows the rules of the country it is calling.
          </p>
          <p className="mt-4 text-soft text-lg leading-relaxed max-w-3xl">
            Has your team ever checked those rules, or does everyone assume somebody else did? Here is what each country expects, in plain words.
          </p>
          <p className="mt-8 text-sm text-soft">General information, not legal advice. Official sources checked on 1 January 2027.</p>
        </div>
      </section>

      {/* Calling hours */}
      <section className="relative z-10 bg-tint">
        <div className={wrap}>
          <h2 className={h2}>What time can your team call?</h2>
          <p className="text-soft max-w-3xl mb-8 leading-relaxed">These are local hours in each country. Select a country to read its rules.</p>
          <ul className="divide-y divide-line border-y border-line">
            {hours.map(([name, href, time, note]) => (
              <li key={name} className="grid gap-x-6 gap-y-1 py-5 md:grid-cols-[1fr_1fr_1.8fr] md:items-center">
                <a href={href} className="text-xl font-semibold underline decoration-line underline-offset-4 hover:text-accent">{name}</a>
                <span className="text-lg font-semibold text-ok">{time}</span>
                <span className="text-soft">{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* India */}
      <section id="india" className="relative z-10 scroll-mt-20">
        <div className={wrap}>
          <h2 className={h2}>Is cold calling legal in India?</h2>
          <p className="text-lg leading-relaxed max-w-3xl">
            Yes. But a sales call from a normal 10-digit number is not. If your team is using normal SIM cards today, what would you do if they stopped working in the middle of a campaign? TRAI, the telecom regulator, asks for five things.
          </p>
          <ol className="mt-10 grid md:grid-cols-[auto_1fr_1.6fr]">
            {indiaSteps.map(([t, d], i) => (
              <li key={t} className="contents">
                <span aria-hidden="true" className="hidden md:block text-3xl font-semibold text-accent border-t border-line py-6 pr-10">{i + 1}</span>
                <h3 className="text-xl font-semibold md:border-t border-t border-line pt-6 md:pb-6 md:pr-12"><span className="md:hidden text-accent mr-2">{i + 1}.</span>{t}</h3>
                <p className="text-soft leading-relaxed md:border-t border-line pt-2 pb-6 md:pt-6">{d}</p>
              </li>
            ))}
          </ol>
          <Source items={[["TRAI on the 140 series, July 2026", SRC.trai140], ["Government release, February 2025", SRC.pib2025], ["Government release, September 2026", SRC.pib2026], ["TRAI regulations, 2018", SRC.tcccpr]]} />
        </div>
      </section>

      {/* What happens */}
      <section className="relative z-10 border-t border-line bg-surface">
        <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <h2 className="text-3xl font-semibold mb-4">What happens if you ignore the rules in India?</h2>
            <dl className="divide-y divide-line border-y border-line">
              <div className="py-5">
                <dt className="font-semibold">First violation</dt>
                <dd className="mt-1 text-soft">All outgoing calls from an unregistered sender are stopped for 15 days.</dd>
              </div>
              <div className="py-5">
                <dt className="font-semibold">Repeat violation</dt>
                <dd className="mt-1 text-soft">Every number is disconnected for one year, with every operator, and the sender is blacklisted.</dd>
              </div>
              <div className="py-5">
                <dt className="font-semibold">How many complaints does it take?</dt>
                <dd className="mt-1 text-soft">Three people in ten days can be enough, if the operator's system has also marked the number as likely spam.</dd>
              </div>
            </dl>
          </div>
          <div>
            <h2 className="text-3xl font-semibold mb-4">What does this have to do with your contact list?</h2>
            <p className="text-lg leading-relaxed">
              Who is more likely to complain: a CFO you had a good reason to call, or a stranger who left that company two years ago and is tired of hearing its name?
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              A correct business contact does not replace the rules. It means fewer strangers pick up, and fewer strangers complain.
            </p>
            <p className="mt-4 text-soft leading-relaxed">
              See <Link to="/b2b-mobile-number-list" className={a}>why business contact numbers go wrong</Link>, or how we prepare{" "}
              <Link to="/b2b-calling-data" className={a}>B2B calling data checked against the DND list</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Write first */}
      <section className="relative z-10 border-t border-line">
        <div className={wrap}>
          <h2 className={h2}>What if they asked you to call?</h2>
          <p className="text-lg leading-relaxed max-w-3xl">
            In India, a written or digital enquiry gives you seven days to contact that person about it. So let your first email or LinkedIn message do the work of a cold call: one problem they will recognise, and one question worth answering.
          </p>
          <p className="mt-4 text-lg leading-relaxed max-w-3xl">
            When they write back and ask for details, call them the same day. Save the reply, because it is your proof.
          </p>
        </div>
      </section>

      {/* US */}
      <section id="us" className="relative z-10 border-t border-line scroll-mt-20">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}>
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold mb-4">Is it legal to cold call a business mobile in the US?</h2>
            <p className="leading-relaxed">
              In general, yes, when a person dials and talks. Most sales calls to a business are exempt from the national Do Not Call rules. The strict limits are on machines.
            </p>
            <p className="mt-4 text-soft leading-relaxed">
              States can add their own rules, so check the states you call. A person can claim $500 for each call that breaks the TCPA, and up to $1,500 if it was done knowingly.
            </p>
          </div>
          <div>
            <dl className="divide-y divide-line border-y border-line">
              {usRows.map(([t, d]) => (
                <div key={t} className="py-5">
                  <dt className="font-semibold">{t}</dt>
                  <dd className="mt-1 text-soft leading-relaxed">{d}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 leading-relaxed">
              <strong>If somebody opts out:</strong> it covers all your future marketing to them, and you have 10 business days at most to stop. The rules on how people can opt out changed on 25 November 2026.
            </p>
            <Source items={[["FTC on Do Not Call", SRC.ftc], ["FCC opt-out rules", SRC.fcc]]} />
          </div>
        </div>
      </section>

      {/* UK and UAE */}
      <section className="relative z-10 border-t border-line bg-surface">
        <div className={`${wrap} grid gap-14 md:grid-cols-2 md:gap-16`}>
          <div id="uk" className="scroll-mt-24">
            <h2 className="text-3xl font-semibold mb-4">Is B2B cold calling legal in the UK?</h2>
            <p className="leading-relaxed">
              Yes. You do not need consent for a live business call. You do need to check two registers first: <strong>TPS</strong> for people and <strong>CTPS</strong> for companies.
            </p>
            <p className="mt-4 text-soft leading-relaxed">
              If a number is on either one, or the person has told you to stop, do not call. A new registration can take 28 days to become active, so check again if your list is a month old.
            </p>
            <p className="mt-4"><Link to="/b2b-data-uk" className={a}>Business contacts in the UK</Link></p>
            <Source items={[["ICO on business-to-business marketing", SRC.ico]]} />
          </div>
          <div id="uae" className="scroll-mt-24">
            <h2 className="text-3xl font-semibold mb-4">Is cold calling legal in the UAE?</h2>
            <p className="leading-relaxed">
              Yes, for companies licensed in the UAE that have approval for telemarketing. Calls go out from a local number registered to the company, <strong>from 9 am to 6 pm</strong>, and never to a number on the Do Not Call register.
            </p>
            <p className="mt-4 text-soft leading-relaxed">
              If the person says no, do not call again. If nobody answers, try once a day at most, and twice a week. The law speaks about calls to a person and does not mention business calls, so ask your licensing authority how it applies to you.
            </p>
            <p className="mt-4"><Link to="/b2b-data-uae" className={a}>Business contacts in the UAE</Link></p>
            <Source items={[["UAE Cabinet Resolution 56 of 2024", SRC.uae]]} />
          </div>
        </div>
      </section>

      {/* Ours and yours */}
      <section className="relative z-10 border-t border-line">
        <div className={wrap}>
          <h2 className={h2}>What we check, and what stays with your team</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <h3 className="text-xl font-semibold text-accent">Before we deliver</h3>
              <ul className="mt-4 space-y-3 leading-relaxed">
                <li className="tick">Every business contact goes through 6 layers of verification</li>
                <li className="tick">Indian mobile numbers are checked against the Do Not Disturb (DND) list</li>
                <li className="tick">US mobile numbers are checked against the National Do Not Call Registry</li>
                <li className="tick">UK mobile numbers are checked against TPS and CTPS</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Before you call</h3>
              <ul className="mt-4 space-y-3 leading-relaxed">
                <li className="tick">Register as a sender and get a 140-series number for India</li>
                <li className="tick">Get telemarketing approval for the UAE</li>
                <li className="tick">Check the registers again if your list is more than a month old</li>
                <li className="tick">Keep one list of everybody who asked you to stop, and share it with the whole team</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-3xl sm:text-4xl font-semibold mb-8">Questions sales teams ask before they call</h2>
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
          <h2 className="text-3xl sm:text-4xl font-semibold text-ink">You know how to call. Now, who should you call?</h2>
          <p className="mt-4 mb-8 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
            Tell us the country, the industry and the job title. Our team sends 10 direct business contacts free, built as per your requirements.
          </p>
          <Link to="/SampleList" className="inline-block px-8 py-4 rounded-lg bg-call hover:bg-call-deep font-medium">Get 10 business contacts free</Link>
        </div>
      </section>
    </div>
  );
}
