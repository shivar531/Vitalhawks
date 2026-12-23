import React from "react";
import GuidePage from "../Component/GuidePage";
import { PRICE_FAQ, WRONG_FAQ, SAMPLE_FAQ, SPEED_FAQ, PRICE_ROWS } from "./shared";

// Route: /b2b-database-provider-india
// Searches (India, per month, Dec 2026): database provider 1,300, data provider
// 1,300, b2b database provider 480, database providers in india 260.
// Accuracy figures for other sellers come from their own sites, 22 Dec 2026.
export default function DatabaseProviderIndia() {
  return (
    <GuidePage
      path="/b2b-database-provider-india"
      eyebrow="B2B database provider in India"
      h1="Choosing a B2B database provider in India"
      shortAnswer="A B2B database provider sells you the contact details of people at companies you want to sell to. In India you will meet three kinds: sellers of ready-made Excel files, software you search yourself, and teams that build a list for your brief. VitalHawks is the third kind. You tell us the job titles, industry and cities, and we send direct mobile numbers and work emails, each checked by a person, from ₹24 to ₹29 per lead."
      offerLine="Not sure it would work for your market?"
      sections={[
        {
          h2: "What happened the last time you bought a list?",
          paras: [
            "Did your team call the first fifty numbers and reach the front desk? Or people who left two years ago? It sounds like the file was big and the useful part of it was small.",
            "Most people compare providers on the number of records. Your sales team feels something else: how many of today's calls reached the right person. That is the number worth comparing.",
          ],
        },
        {
          h2: "The three kinds of provider, side by side",
          table: {
            head: ["", "Ready-made files", "Search software", "A list built for you"],
            rows: [
              ["What you get", "A fixed Excel file by city or industry", "A login and credits", "A finished list for your brief"],
              ["Who does the searching", "Nobody, you take what is in the file", "Your team", "The provider's team"],
              ["How fresh it is", "Depends on when the file was made", "Depends on the tool's last update", "Researched after you order"],
              ["How you pay", "Once per file", "Per user or per credit", "Per lead"],
              ["Works well when", "You need many names at a low price", "Your team looks people up all day", "You want your team calling, not searching"],
              ["Example", "99DataCD, 77Data", "Apollo, Lusha, D&B Hoovers", "VitalHawks"],
            ],
          },
          paras: [
            "None of these is wrong. A low-priced file can be fine if you only need company names. It gets costly when your salespeople spend their day finding out which rows still work.",
          ],
        },
        {
          h2: "Six questions to ask before you pay anyone",
          steps: [
            { title: "Is it a direct mobile or an office line?", text: "Ask to see the column. Many files mix both under the word phone." },
            { title: "When was this contact last checked, and by whom?", text: "A date and a person mean something. The word verified alone does not." },
            { title: "What accuracy do you promise in writing?", text: "Ask every seller. On their own sites, checked on 22 December 2026, 99DataCD states 75 to 85% and 77Data states 70 to 80%." },
            { title: "What do I get when a number is wrong?", text: "A replacement, a refund or nothing. Get the answer before you pay." },
            { title: "Can I test it on my own market?", text: "A sample of someone else's buyers tells you nothing about yours." },
            { title: "Has the same file been sold to others?", text: "If it has, your buyers have already had those calls." },
          ],
        },
        {
          h2: "What VitalHawks charges",
          paras: ["Every lead includes the direct mobile number, the work email, the job title and the company."],
          table: PRICE_ROWS,
          links: [{ name: "See what each pack includes", path: "/Pricing" }],
        },
        {
          h2: "When we are not the right provider",
          paras: [
            "If you need every shop in a city, consumer phone numbers or a credit report on a company, someone else will serve you better. We find decision-makers at businesses, and most of our clients ask for CXOs and department heads.",
          ],
          links: [
            { name: "CXO database India", path: "/cxo-database-india" },
            { name: "Company database India", path: "/company-database-india" },
            { name: "Compare with Dun & Bradstreet", path: "/dun-and-bradstreet-alternative" },
            { name: "Compare with Denave", path: "/denave-alternative" },
          ],
        },
      ]}
      faqs={[
        { q: "Which is the best B2B database provider in India?", a: "It depends on who you sell to. Pick two or three, give each the same brief, ask for 10 to 20 contacts and call them all. The provider whose contacts pick up and match your brief is the best one for you." },
        PRICE_FAQ,
        SPEED_FAQ,
        WRONG_FAQ,
        SAMPLE_FAQ,
        { q: "Which industries do you cover?", a: "Manufacturing, IT services, SaaS, financial services, insurance, pharma, healthcare companies, real estate, logistics, ecommerce and cybersecurity, among others. If we can't find the people you need, we tell you before you pay." },
      ]}
      ctaHeading="Would you be against testing us next to the provider you use now?"
      ctaText="Send us the brief you gave them. We build 10 leads to it, free. Call both lists and see which one gets you talking."
      related={[
        { name: "Database providers in Bangalore", path: "/database-provider-bangalore" },
        { name: "Database providers in Delhi NCR", path: "/database-provider-delhi-ncr" },
        { name: "Database providers in Mumbai", path: "/database-provider-mumbai" },
        { name: "B2B calling data", path: "/b2b-calling-data" },
      ]}
    />
  );
}
