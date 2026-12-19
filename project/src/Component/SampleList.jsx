import React, { useState, useRef, useEffect } from "react";
import emailjs from "@emailjs/browser";

// FAQ answers are always in the HTML (no click-to-render) so Google and AI
// crawlers can read them, and the FAQPage JSON-LD is rendered inline so it is
// present in the prerendered page (not added later by useEffect).
const faqs = [
  {
    q: "Is the 10-lead sample really free?",
    a: "Yes. We build 10 verified leads to the criteria you give us and send them to your work email. There is no card, no contract and no obligation to buy.",
  },
  {
    q: "What do I get in the sample?",
    a: "10 decision-makers that match your target role, industry and location, each with their direct mobile number, work email, title and company. It is built the same way as a paid list, so you are judging the real thing.",
  },
  {
    q: "How long does the free sample take?",
    a: "The 10 verified leads are in your inbox within 48 hours of your brief, the same turnaround as a paid list.",
  },
  {
    q: "Can the sample cover UK or UAE contacts?",
    a: "Yes. The sample is built for the market you sell into, whether that is the US, the UK or the UAE, and it is built the same way as a paid list for that market, direct mobile numbers first with verified work emails alongside.",
  },
  {
    q: "How should I check the sample?",
    a: "Call a few of the direct mobile numbers, run the emails through any verifier you trust, and check the people against LinkedIn and your CRM. Then decide for yourself.",
  },
  {
    q: "Are US mobile numbers checked against the Do Not Call list?",
    a: "Yes. US mobile numbers are checked against the National Do Not Call Registry before delivery, in the sample and in every paid list.",
  },
  {
    q: "What does a full list cost after the sample?",
    a: "$1.25 per verified lead on the 3,000-lead plan. On paid plans, any direct mobile number that turns out to be wrong is replaced free. Larger plans are listed on the Pricing page.",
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

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SampleList() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const inputRef = useRef(null);

  const steps = [
    {
      question: "Who do you want to reach?",
      placeholder: "e.g. VPs of Sales at SaaS companies",
      key: "target",
    },
    {
      question: "Which industry?",
      placeholder: "e.g. SaaS, Healthcare, Finance",
      key: "industry",
    },
    {
      question: "Target location?",
      placeholder: "e.g. US, UK, UAE, California",
      key: "location",
    },
    {
      question: "Your name?",
      placeholder: "Enter your name",
      key: "name",
    },
    {
      question: "Where should we send your sample?",
      placeholder: "Work email",
      key: "email",
    },
  ];

  // Sends the request through the same EmailJS service and template the
  // "Book a call" popup already uses, so no new env vars are needed.
  const sendRequest = async (data) => {
    setStatus("sending");
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_POPUP_TEMPLATE_ID,
        {
          from_name: data.name,
          from_email: data.email,
          company: "",
          plan: "FREE 10-LEAD SAMPLE REQUEST",
          target_roles: data.target,
          message: `Free 10-lead sample request (from /SampleList)\nTarget: ${data.target}\nIndustry: ${data.industry}\nLocation: ${data.location}\nName: ${data.name}\nEmail: ${data.email}`,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      setStatus("sent");

      if (window.gtag) {
        window.gtag("event", "conversion", {
          send_to: "AW-18349280524/Hbz3CKDmu9YcEIyaz61E",
          value: 1.0,
          currency: "INR",
        });
      }
    } catch (err) {
      console.error("EmailJS Error:", err);
      setStatus("failed");
    }
  };

  const handleSubmit = (raw) => {
    const value = (raw || "").trim();
    if (!value) return false;

    const key = steps[step].key;
    if (key === "email" && !EMAIL_RE.test(value)) {
      setError("Enter a valid work email so we can send your sample");
      return false;
    }
    setError("");

    const next = { ...answers, [key]: value };
    setAnswers(next);
    setStep((prev) => prev + 1);

    if (step === steps.length - 1) sendRequest(next);
    return true;
  };

  useEffect(() => {
    if (step > 0) inputRef.current?.focus();
  }, [step]);

  return (
    <section className="bg-[#050507] text-white min-h-screen px-6 pt-44 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-3xl mx-auto w-full">
        {/* HEADER */}
        <p className="text-xs tracking-[0.4em] text-purple-400 mb-6">
          FREE SAMPLE: 10 VERIFIED LEADS
        </p>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-6">
          Get 10 decision-makers with verified direct mobile numbers, free
        </h1>

        {/* ANSWER-FIRST PARAGRAPH */}
        <p className="text-gray-300 text-lg leading-relaxed mb-6">
          Not sure a list from us would work for your market? Tell us who you sell to and we will build 10 real decision-makers that
          match, each with a hand-verified direct mobile number and work email.
          It costs nothing and there is no contract. Call a few of the numbers
          yourself, then decide if a full list is worth it.
        </p>

        <ul className="text-gray-400 space-y-2 mb-12 list-disc pl-5">
          <li>Built from scratch to your role, industry and location</li>
          <li>Direct mobile numbers first, work emails alongside, all checked by hand</li>
          <li>US mobile numbers checked against the National Do Not Call Registry</li>
          <li>Full lists from $1.25 per verified lead (3,000-lead plan), wrong mobiles replaced free</li>
        </ul>

        {/* CHAT FLOW */}
        <div className="space-y-6">
          {steps.slice(0, step).map((s, i) => (
            <div key={i} className="space-y-2 text-left">
              <p className="text-gray-400">{s.question}</p>
              <p className="text-white text-lg">{answers[s.key]}</p>
            </div>
          ))}

          {/* CURRENT STEP */}
          {step < steps.length && (
            <div className="space-y-4 text-left">
              <label htmlFor="sample-input" className="block text-gray-300 text-xl">
                {steps[step].question}
              </label>

              <input
                id="sample-input"
                ref={inputRef}
                type={steps[step].key === "email" ? "email" : "text"}
                placeholder={steps[step].placeholder}
                className="w-full p-4 text-lg rounded-xl bg-white/5 border border-white/10 focus:border-white/30 outline-none transition"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    if (handleSubmit(e.target.value)) e.target.value = "";
                  }
                }}
              />

              {error && <p className="text-red-400 text-sm">{error}</p>}

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    const el = inputRef.current;
                    if (el && handleSubmit(el.value)) el.value = "";
                  }}
                  className="px-5 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm"
                >
                  {step === steps.length - 1 ? "Send my free sample" : "Next"}
                </button>
                <p className="text-xs text-gray-500">or press Enter ↵</p>
              </div>
            </div>
          )}

          {/* RESULT */}
          {step === steps.length && (
            <div className="text-center mt-10 space-y-4">
              {status === "sending" && (
                <p className="text-gray-400">Sending your request...</p>
              )}

              {status === "sent" && (
                <>
                  <h2 className="text-3xl font-light">You're all set</h2>
                  <p className="text-gray-400">
                    We've got your request and will email your 10 verified
                    leads to {answers.email}.
                  </p>
                </>
              )}

              {status === "failed" && (
                <>
                  <h2 className="text-2xl font-light">
                    Your request didn't go through
                  </h2>
                  <p className="text-gray-400">
                    Please try again, or email the details below to{" "}
                    <a href="mailto:info@vitalhawks.com" className="text-purple-400 underline">
                      info@vitalhawks.com
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => sendRequest(answers)}
                    className="px-5 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-sm"
                  >
                    Try again
                  </button>
                </>
              )}

              <div className="mt-6 border border-white/10 rounded-xl p-4 sm:p-6 text-left text-sm text-gray-400">
                <p><strong>Target:</strong> {answers.target}</p>
                <p><strong>Industry:</strong> {answers.industry}</p>
                <p><strong>Location:</strong> {answers.location}</p>
                <p><strong>Email:</strong> {answers.email}</p>
              </div>
            </div>
          )}
        </div>

        {/* FAQ: answers always in the HTML */}
        <div className="mt-20 text-left">
          <h2 className="text-2xl font-light mb-6">Questions about the free sample</h2>
          <div className="space-y-6">
            {faqs.map((f, i) => (
              <div key={i} className="border-b border-white/10 pb-5">
                <h3 className="text-white text-lg mb-2">{f.q}</h3>
                <p className="text-gray-400 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-400 mt-8">
            See full plans on the{" "}
            <a href="/Pricing" className="text-purple-400 underline">Pricing page</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
