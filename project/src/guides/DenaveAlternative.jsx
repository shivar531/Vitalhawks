import React from "react";
import GuidePage from "../Component/GuidePage";
import { PRICE_FAQ, WRONG_FAQ, SAMPLE_FAQ, SPEED_FAQ } from "./shared";

// Route: /denave-alternative
// Denave facts come from its own pages, checked 22 December 2026:
// denave.com/en-in/services/intelligent-data-services and
// denave.com/services/sales-intelligence. Re-check before changing them.
export default function DenaveAlternative() {
  return (
    <GuidePage
      path="/denave-alternative"
      eyebrow="Denave alternative"
      h1="Denave alternative for B2B contact data"
      shortAnswer="Denave is a large sales services company from Noida. It offers B2B data along with telesales, field sales, marketing and training. If you want one partner to run all of that, Denave may fit. If you only need a contact list your own team can call, VitalHawks is a simpler option: direct mobile numbers and work emails for your brief, checked by a person, at a price you can see, from ₹24 to ₹29 per India lead."
      offerLine="Not sure it would work for your market?"
      sections={[
        {
          h2: "Do you need a sales partner, or do you need numbers to call?",
          paras: [
            "If your team can already sell, it may feel like too much to go through a long buying process just to get a list. You want to know the price, see a few contacts and start.",
          ],
        },
        {
          h2: "Denave and VitalHawks, side by side",
          table: {
            head: ["", "Denave", "VitalHawks"],
            rows: [
              ["What they do", "Data, telesales, field sales, marketing, training, retail services", "Contact lists first. Lead generation and creatives if you ask"],
              ["Database", "Its India page states 10 million+ companies and 33 million+ contacts", "Researched for each order, up to 2,000 contacts a day"],
              ["How it's checked", "States bots, desk research, calls and human checks", "A person checks every number and email"],
              ["Accuracy stated", "90% on its India data page, 85% on its sales intelligence page", "100% guarantee: wrong mobiles replaced free on paid plans"],
              ["Price", "Not published. The enquiry form's lowest budget band is ₹1 to 2 lakh", "₹29,000 for 1,000 India leads"],
              ["To start", "Fill in an enquiry form", "Book a 15-minute call or ask for 10 free leads"],
            ],
          },
          paras: ["Denave's details come from its own website, checked on 22 December 2026. They may have changed, so confirm with Denave."],
          links: [
            { name: "Denave's India data page", path: "https://www.denave.com/en-in/services/intelligent-data-services/" },
            { name: "Denave's sales intelligence page", path: "https://www.denave.com/services/sales-intelligence/" },
          ],
        },
        {
          h2: "Denave may suit you better if",
          list: [
            "You want someone else to make the calls as well as supply the data",
            "You need field teams or retail staff",
            "You are running one programme across several Asian countries",
            "Your company prefers a large vendor with a formal buying process",
          ],
        },
        {
          h2: "VitalHawks may suit you better if",
          list: [
            "Your own team does the calling",
            "You want to know the price before you talk to anyone",
            "You need a first list of 1,000, not a large contract",
            "You want to speak to the founder, not a queue",
          ],
        },
      ]}
      faqs={[
        { q: "Is VitalHawks connected to Denave?", a: "No. Denave is a separate company and its name belongs to its owner. We mention it only to compare the two services." },
        { q: "What is the smallest list I can order?", a: "Our packs start at 1,000 leads. Before that, you can test 10 leads free." },
        { q: "Do you also make the calls for us?", a: "Our main work is the contact list. If you'd like us to book meetings for you as well, ask us about lead generation on the call." },
        SPEED_FAQ,
        PRICE_FAQ,
        WRONG_FAQ,
        SAMPLE_FAQ,
      ]}
      ctaHeading="Would you be open to comparing 10 leads from each?"
      ctaText="Give us the same brief. We build 10 leads to it, free, so you can judge by who picks up."
      related={[
        { name: "Dun & Bradstreet alternative", path: "/dun-and-bradstreet-alternative" },
        { name: "B2B database provider in India", path: "/b2b-database-provider-india" },
        { name: "Database providers in Delhi NCR", path: "/database-provider-delhi-ncr" },
        { name: "Lead generation", path: "/lead-generation" },
      ]}
    />
  );
}
