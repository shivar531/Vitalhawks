import React from "react";
import GuidePage from "../Component/GuidePage";
import { PRICE_FAQ, WRONG_FAQ, SAMPLE_FAQ } from "./shared";

// Route: /company-database-india
// Searches (India, per month, Dec 2026): company data 720, company database
// india 390, indian companies database 390, corporate database 110.
export default function CompanyDatabaseIndia() {
  return (
    <GuidePage
      path="/company-database-india"
      eyebrow="Company database India"
      h1="Company database India, with the person who decides"
      shortAnswer="VitalHawks provides a database of Indian companies that match your requirements, along with the right decision-maker at each one. You get the company's name, industry, size and city, plus that person's verified mobile number and work email. Prices start at ₹29 per lead and go down to ₹24 on 10,000 leads."
      offerLine="Not sure it would work for your market?"
      sections={[
        {
          h2: "You have the company list. Then what?",
          paras: [
            "You find 500 companies that look right. Someone on your team opens LinkedIn, looks for the right person, guesses an email and calls the number on the website. How many of the 500 are you still working on a month later?",
            "It seems like the list was never the hard part. Getting to the person inside the company is.",
          ],
        },
        {
          h2: "Where to get company data in India, and what each source gives you",
          table: {
            head: ["Source", "Good for", "What is missing"],
            rows: [
              ["A custom list from VitalHawks", "The right companies with the right person in each", "Not a source for credit reports or filings"],
              ["Ministry of Corporate Affairs records", "Checking that a company is registered, and who its directors are", "Direct numbers for sales, marketing, HR or IT heads"],
              ["Company research sites such as Tofler", "Financials and filings", "People to call below director level"],
              ["Business directories", "Local shops and small firms", "Usually the general number, not a person"],
              ["Ready-made Excel files", "Many names at a low price", "Often unclear when it was last checked"],
            ],
          },
        },
        {
          h2: "What you get for each company",
          list: [
            "Company name, website and industry",
            "Company size, revenue range and location",
            "The decision-maker's name and job title",
            "Their direct mobile number",
            "Their work email",
            "A lead score based on your business, with buying-intent signals",
          ],
          paras: ["The file comes in Excel or CSV and is ready to upload to HubSpot, Salesforce, Zoho or Pipedrive."],
        },
        {
          h2: "How you can narrow the list",
          paras: [
            "Not sure which title to ask for? Our [B2B contact lists by role](/b2b-contact-lists-by-role) explain who decides on what. Working one city at a time? See [Bangalore](/database-provider-bangalore), [Mumbai](/database-provider-mumbai) and [Delhi NCR](/database-provider-delhi-ncr).",
          ],
          list: [
            { title: "Industry.", text: "For example auto parts makers, private lenders, IT services firms or D2C brands." },
            { title: "Size.", text: "By number of employees or revenue range." },
            { title: "Place.", text: "One industrial area, one city, a few states or all of India." },
            { title: "Person.", text: "Founder, MD, CFO, plant head, HR head, purchase head or any title you name." },
            { title: "Your own company list.", text: "Already know the companies? On paid orders, send us the names and we find the right person in each." },
          ],
          links: [
            { name: "Manufacturing", path: "/manufacturing-database" },
            { name: "IT companies", path: "/it-company-database" },
            { name: "Financial services", path: "/financial-services" },
            { name: "Real estate", path: "/real-estate-database" },
            { name: "Pharma", path: "/pharmaceutical-database" },
            { name: "Logistics", path: "/logistics-database" },
          ],
        },
      ]}
      faqs={[
        { q: "Is there a free company database in India?", a: "Yes, for basic facts. The Ministry of Corporate Affairs website lets you look up registered companies. It confirms that a company exists and shows official details, but it is not made for finding sales contacts." },
        { q: "Can I get a list of companies in one city or industrial area?", a: "Yes. Tell us the area, the industry and the size of company you want. We build the list around that and add the decision-maker at each company." },
        { q: "Do you give one contact per company or more?", a: "Whichever you need. Some teams want one decision-maker per company. Others sell to a group and ask for two or three roles at each." },
        PRICE_FAQ,
        WRONG_FAQ,
        SAMPLE_FAQ,
      ]}
      ctaHeading="Which 10 companies would you want to be talking to this week?"
      ctaText="Tell us the industry, the city and the role. We build 10 leads to that brief, free, so you can call them before you decide."
      related={[
        { name: "B2B database provider in India", path: "/b2b-database-provider-india" },
        { name: "CXO database India", path: "/cxo-database-india" },
        { name: "Business email list", path: "/business-email-list" },
        { name: "Data by industry", path: "/Industries" },
      ]}
    />
  );
}
