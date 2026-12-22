import React from "react";
import AlternativeLayout from "./AlternativeLayout";

const data = {
  competitor: "SignalHire",
  path: "/signalhire-alternative",
  title: "SignalHire Alternative | Verified Direct Mobiles at $1.25 a Lead",
  description:
    "A done-for-you SignalHire alternative: direct mobile numbers of decision-makers, hand-verified, with work emails. Wrong mobiles replaced free; US mobiles DNC-checked. Test 10 free leads.",
  heroSub:
    "Are your reps finding people one at a time when they need a whole list? SignalHire is quick and recruiter-friendly, with unlimited seats. It isn't built to hand your sales team a finished, verified list, and that is what we do.",
  fairPlay:
    "SignalHire is fast and genuinely well-built for what it does. The extension returns work and personal emails plus mobile numbers in a click, seats are unlimited so whole teams can share a credit pool, and it verifies contacts at the point of reveal. For recruiters and small teams doing profile-by-profile sourcing, it's a practical tool.",
  stayIf:
    "you're recruiting or sourcing profile-by-profile, you value unlimited seats sharing one credit pool, and a browser extension matches how your team works.",
  table: [
    { label: "What you buy", them: "Software subscription - contact reveals via extension", us: "A finished, verified contact list" },
    { label: "Who builds the list", them: "Your team, revealing contacts one at a time", us: "Our research team, from your brief" },
    { label: "Pricing model", them: "Credit plans; unlimited seats sharing one credit pool", us: "Per verified contact - no credits, no seats" },
    { label: "Seats", them: "Unlimited users on paid plans", us: "Not applicable - you're buying a list, not logins" },
    { label: "Accuracy guarantee", them: "See SignalHire's current terms", us: "95% at delivery - wrong mobile numbers replaced free on paid plans" },
    { label: "Verification", them: "Verified at the point of reveal", us: "Checked by a person before every delivery" },
    { label: "Turnaround", them: "Instant per reveal", us: "List in your inbox within 48 hours" },
    { label: "Best suited to", them: "Recruiters and teams sourcing profile-by-profile", us: "Bulk lists including contacts with no profile" },
  ],
  tableNote:
    "SignalHire details reflect the vendor's publicly published plans and widely reported product behaviour, including unlimited seats and its credit-based reveal model. Verify current plans on SignalHire's website.",
  asOf: "July 2026",
  faqs: [
    {
      q: "Why would a sales team look elsewhere?",
      a: "Single-source databases can only return what they hold. In manufacturing, healthcare and regional business, many decision-makers have no active professional profile to reveal — so we research and verify them by hand instead.",
    },
    {
      q: "How does the pricing model differ?",
      a: "SignalHire sells credits, with reveals consumed one contact at a time and higher tiers gated by allowances. We charge per verified contact delivered, with no subscription, no seats and no credit expiry.",
    },
    {
      q: "Do you provide mobile numbers?",
      a: "Yes — direct mobile numbers plus verified work emails on every contact, as standard.",
    },
    {
      q: "How accurate is the data?",
      a: "We guarantee 95% accuracy at delivery. Every contact, with its direct mobile number and work email, is researched and checked by a person on our team before the list is sent, not matched automatically by a tool. You can judge the accuracy yourself first: ask for 10 free verified leads from your own segment.",
    },
    {
      q: "Can you handle sustained volume?",
      a: "Yes. We delivered 500–600 hand-verified contacts every working day for three consecutive weeks for a leading marketplace.",
    },
  ],
};

export default function SignalHireAlternative() {
  return <AlternativeLayout data={data} />;
}
