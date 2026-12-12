import React from "react";
import AlternativeLayout from "./AlternativeLayout";

const data = {
  competitor: "Lusha",
  path: "/lusha-alternative",
  title: "Lusha Alternative | Verified Direct Mobiles at $1.25 a Lead",
  description:
    "A done-for-you Lusha alternative: direct mobile numbers of decision-makers, hand-verified, with work emails. Wrong mobiles replaced free; US mobiles DNC-checked. Test 10 free leads.",
  heroSub:
    "What happens to your credit balance when you need a few thousand mobile numbers instead of a handful? Lusha's extension is excellent for quick lookups one profile at a time. At list scale, credit-based lookups stop being the efficient path.",
  fairPlay:
    "Lusha is the simplest contact-lookup experience in the category. Its Chrome extension is fast, the interface is clean, and for a rep enriching profiles one at a time on LinkedIn it's genuinely hard to beat. For small teams doing focused, low-volume prospecting, it does its job well.",
  stayIf:
    "your reps work profile-by-profile on LinkedIn, your volumes are modest, and a browser extension fits your workflow better than a delivered file.",
  table: [
    { label: "What you buy", them: "Software subscription - contact lookup via extension", us: "A finished, verified contact list" },
    { label: "Who builds the list", them: "Your reps, one profile at a time", us: "Our research team, from your brief" },
    { label: "Pricing model", them: "Subscription with credits; phone reveals consume more credits than emails", us: "Per verified contact - no credits, no seats" },
    { label: "Primary workflow", them: "Chrome extension on professional profiles", us: "You send a brief; we send a file" },
    { label: "Accuracy guarantee", them: "See Lusha's current terms", us: "95% at delivery - wrong mobile numbers replaced free" },
    { label: "Verification", them: "Platform-verified at database scale", us: "Checked by a person before every delivery" },
    { label: "Turnaround", them: "Instant per lookup", us: "Brief by 5 PM, list by 11 AM next day" },
    { label: "Best suited to", them: "Fast, low-volume lookups on profiles", us: "Bulk lists including contacts with no profile" },
  ],
  tableNote:
    "Lusha details reflect the vendor's publicly published plans and widely reported product behaviour, including its documented credit model where phone reveals cost more credits than emails. Verify current plans on Lusha's website.",
  asOf: "July 2026",
  themPrice: "From $37.45 per user a month billed yearly; a phone reveal costs 5 credits",
  pricing: {
    sourceUrl: "https://www.lusha.com/pricing/",
    checked: "12 December 2026",
    points: [
      "Lusha has Free, Starter, Pro, Premium and Scale plans, priced per user.",
      "Billed yearly, Starter is $37.45 a month with 400 credits, Pro is $52.45 a month with 600 credits, and Premium is $299.95 a month with 3,400 credits. Billed monthly they are $49.90, $69.90 and $399.90. Scale is custom.",
      "An email reveal costs 1 credit and a phone number reveal costs 5 credits.",
    ],
    perContact:
      "Our working: on Pro billed yearly, 600 credits cover up to 120 phone reveals a month, about $0.44 per phone reveal if every credit goes on phones. That is before anyone checks whether the number reaches the right person.",
  },
  faqs: [
    {
      q: "Why would I switch from Lusha for bulk lists?",
      a: "Lusha is built around one-at-a-time lookups on profiles. If your targets are manufacturers, hospitals or regional firms — where many decision-makers have no active profile — there's often nothing to look up. We research those contacts by hand instead.",
    },
    {
      q: "How does pricing compare?",
      a: "Different model entirely. Lusha sells credits on a subscription, with phone reveals typically costing more credits than emails. We charge per verified contact delivered — no subscription, no seats, no credits expiring unused.",
    },
    {
      q: "Do you provide mobile numbers?",
      a: "Yes — direct mobile numbers plus verified work emails on every contact, as standard. Not a separate cost or a premium tier.",
    },
    {
      q: "What if the data is wrong?",
      a: "We guarantee 95% accuracy at delivery. On paid plans, any direct mobile number that turns out to be wrong is replaced free. US mobile numbers are also checked against the National Do Not Call Registry before delivery.",
    },
    {
      q: "Can you handle large volumes?",
      a: "Yes. We've delivered 500–600 hand-verified contacts every working day for three consecutive weeks for a leading insurance marketplace.",
    },
  ],
};

export default function LushaAlternative() {
  return <AlternativeLayout data={data} />;
}
