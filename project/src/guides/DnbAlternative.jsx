import React from "react";
import GuidePage from "../Component/GuidePage";
import { PRICE_FAQ, WRONG_FAQ, SAMPLE_FAQ } from "./shared";

// Route: /dun-and-bradstreet-alternative
// Searches (India, per month, Dec 2026): d&b hoovers 880, dnb hoovers 110,
// dun and bradstreet competitors 40.
// Facts: dnb.co.in Hoovers page (company and contact counts, D-U-N-S) and
// published price reviews (landbase.com, uplead.com), Dec 2026.
export default function DnbAlternative() {
  return (
    <GuidePage
      path="/dun-and-bradstreet-alternative"
      eyebrow="Dun & Bradstreet alternative"
      h1="Dun & Bradstreet alternative for reaching decision-makers in India"
      shortAnswer="Dun & Bradstreet is strong on company facts: credit reports, D-U-N-S numbers, ownership and a very large company database called D&B Hoovers. If what you need is the direct mobile number of the person to call, VitalHawks may suit you better. We build the list for your brief, a person checks each contact, and India leads cost ₹29 each, down to ₹24 on 10,000."
      offerLine="Not sure it would work for your market?"
      sections={[
        {
          h2: "First, what are you trying to do?",
          paras: [
            "People look for a D&B alternative for two very different reasons. Some want to know if a company is safe to do business with. Others want to sell to that company.",
            "If it's the first, stay with D&B. We don't do credit reports. If it's the second, keep reading.",
          ],
        },
        {
          h2: "D&B Hoovers and VitalHawks, side by side",
          table: {
            head: ["", "D&B Hoovers", "VitalHawks"],
            rows: [
              ["What it is", "Software to search companies and contacts", "A finished list built for you"],
              ["Known for", "Company data, corporate family trees, D-U-N-S", "Direct mobile numbers of decision-makers"],
              ["Size", "D&B India's site states 206 million companies and 178 million professional profiles", "No fixed database. Up to 2,000 contacts a day researched for your order"],
              ["Who builds the list", "Your team, using filters", "Our team, from your brief"],
              ["Price", "US Essentials plan is reported at $49 a month for 150 company and 150 contact credits. The full product is by quote", "₹29 per India lead, down to ₹24 on 10,000"],
              ["To try it", "First month of the US Essentials plan is reported as free", "10 leads built to your brief, free"],
              ["Wrong number", "Ask D&B for their current terms", "Replaced free within 48 hours on paid plans"],
            ],
          },
          paras: [
            "D&B details come from dnb.co.in and published price reviews, checked on 22 December 2026. Plans change, so confirm with D&B before you decide.",
          ],
          links: [
            { name: "D&B Hoovers on dnb.co.in", path: "https://www.dnb.co.in/sales-and-marketing-solutions/dnb-hoovers" },
            { name: "Hoovers price review by Landbase", path: "https://www.landbase.com/blog/dnb-hoovers-pricing" },
          ],
        },
        {
          h2: "Stay with Dun & Bradstreet if",
          list: [
            "You need a credit report or risk check on a company",
            "You need a D-U-N-S number, which D&B alone manages in India",
            "You want to see which companies belong to the same group",
            "You have a team that will use the software every day",
          ],
        },
        {
          h2: "Talk to us if",
          list: [
            "Your salespeople need mobile numbers, not company profiles",
            "You'd rather explain your buyer once than learn a tool",
            "You want to pay for the leads you get, with no yearly contract",
            "Your buyers are plant heads, owners or department heads who are hard to find online",
          ],
          paras: ["Plenty of teams could use both: D&B to choose the companies, and us to find the person inside each one."],
        },
      ]}
      faqs={[
        { q: "Is VitalHawks connected to Dun & Bradstreet?", a: "No. Dun & Bradstreet, D&B Hoovers and D-U-N-S belong to their owner. We use the names here only to compare the two services." },
        { q: "Can you give me a D-U-N-S number?", a: "No. Please go to Dun & Bradstreet India for that." },
        { q: "I already have a company list from D&B. Can you add contacts?", a: "Yes. On paid orders, send us the company names and the roles you want, and we find the decision-maker, direct mobile and work email at each." },
        PRICE_FAQ,
        WRONG_FAQ,
        SAMPLE_FAQ,
      ]}
      ctaHeading="Would it be unreasonable to compare the two on your own buyers?"
      ctaText="Give us the same brief you'd type into Hoovers. We build 10 leads to it, free. Call them and compare."
      related={[
        { name: "Denave alternative", path: "/denave-alternative" },
        { name: "ZoomInfo alternative", path: "/zoominfo-alternative" },
        { name: "Company database India", path: "/company-database-india" },
        { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
      ]}
    />
  );
}
