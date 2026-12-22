import React from "react";
import AlternativeLayout from "./AlternativeLayout";

const data = {
  competitor: "SignalHire",
  path: "/signalhire-alternative",
  title: "SignalHire Alternative | Verified Direct Mobiles at $0.40 a Lead",
  description:
    "A done-for-you SignalHire alternative: direct mobile numbers of decision-makers, human-verified, with work emails. Wrong mobiles replaced free; US mobiles DNC-checked. Test 10 free leads.",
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
    { label: "Accuracy guarantee", them: "See SignalHire's current terms", us: "100% accuracy guarantee - every wrong number replaced free" },
    { label: "Verification", them: "Verified at the point of reveal", us: "Human-verified before every delivery" },
    { label: "Turnaround", them: "Instant per reveal", us: "Up to 2,000 fresh contacts delivered a day" },
    { label: "Best suited to", them: "Recruiters and teams sourcing profile-by-profile", us: "Bulk lists including contacts with no profile" },
  ],
  tableNote:
    "SignalHire details reflect the vendor's publicly published plans and widely reported product behaviour, including unlimited seats and its credit-based reveal model. Verify current plans on SignalHire's website.",
  asOf: "July 2026",
  faqs: [
    {
      q: "Why would a sales team look elsewhere?",
      a: "Single-source databases can only return what they hold. In manufacturing, healthcare and regional business, many decision-makers have no active professional profile to reveal — so we research and human-verify them instead.",
    },
    {
      q: "How does the pricing model differ?",
      a: "SignalHire sells credits, with reveals consumed one contact at a time and higher tiers gated by allowances. We charge $0.40 per verified contact delivered (down to $0.36 on 10,000 leads), with no subscription, no seats and no credit expiry.",
    },
    {
      q: "Do you provide mobile numbers?",
      a: "Yes — direct mobile numbers plus verified work emails on every contact, as standard.",
    },
    {
      q: "What if the data is wrong?",
      a: "Every list comes with a 100% accuracy guarantee: on paid plans, any direct mobile number that turns out to be wrong is replaced free within 48 hours. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
    },
    {
      q: "Can you handle sustained volume?",
      a: "Yes. We now deliver up to 2,000 fresh contacts a day, researched for each order: 1,000 leads within a day, 5,000 in about 3 days and 10,000 in about 5 days. Before that, we delivered 500–600 human-verified contacts every working day for three consecutive weeks for a leading marketplace.",
    },
  ],
};

export default function SignalHireAlternative() {
  return <AlternativeLayout data={data} />;
}
