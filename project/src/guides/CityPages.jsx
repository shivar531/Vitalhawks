import React from "react";
import GuidePage from "../Component/GuidePage";
import { PRICE_FAQ, WRONG_FAQ, SAMPLE_FAQ } from "./shared";

// Routes: /database-provider-bangalore, -delhi-ncr, -mumbai
// Searches (India, per month, Dec 2026): Bangalore 140, Mumbai 90, Delhi 70,
// plus "gurgaon calling data" 1,300. Each city has its own content on purpose:
// don't copy one page to make another city.

export function DatabaseProviderBangalore() {
  return (
    <GuidePage
      path="/database-provider-bangalore"
      eyebrow="Database provider in Bangalore"
      h1="B2B database provider for Bangalore"
      shortAnswer="VitalHawks provides verified contact details of decision-makers at companies in Bangalore, including founders, CTOs, HR heads and plant heads. You choose the industry, company size and area, and we share their direct mobile numbers and work emails. Prices start at ₹29 per lead and go down to ₹24 on 10,000 leads. Your first 10 leads are free."
      offerLine="Not sure it would work for your market?"
      sections={[
        {
          h2: "Everyone is calling the same Bangalore founders",
          paras: [
            "If you sell software or services, Bangalore is probably first on your list. It is first on everyone else's too. A funded founder in Koramangala probably hears from a new vendor most days.",
            "So what makes them talk to you? Usually two things: you reached them directly, and you knew something about their company before you called. A list with only a name and a company gives you neither.",
          ],
        },
        {
          h2: "Where Bangalore's companies are, and who to ask for",
          table: {
            head: ["Area", "Mostly", "People to ask for"],
            rows: [
              ["Koramangala, HSR Layout, Indiranagar", "Startups and SaaS", "Founder, co-founder, growth head"],
              ["Whitefield, Outer Ring Road", "IT services and global company centres", "CTO, IT head, HR head, admin head"],
              ["Electronic City", "Large IT and electronics firms", "Delivery head, HR head, purchase head"],
              ["Peenya", "Machine shops and engineering firms", "Owner, MD, plant head"],
              ["Bommasandra, Jigani", "Pharma, biotech and engineering", "Plant head, quality head, purchase head"],
              ["Near Devanahalli", "Aerospace and logistics", "Operations head, quality head"],
            ],
          },
        },
        {
          h2: "The part of the city most lists miss",
          paras: [
            "Tech people keep their profiles up to date, so every tool has them. The owner of a 60-person machine shop in Peenya may not have a profile at all. If you sell equipment, finance, insurance or industrial software, that owner may be a better buyer than another startup.",
            "Those are the people a researcher finds and a search tool doesn't.",
          ],
          links: [
            { name: "IT company database", path: "/it-company-database" },
            { name: "SaaS company database", path: "/saas-companies-database" },
            { name: "Manufacturing database", path: "/manufacturing-database" },
          ],
        },
      ]}
      faqs={[
        { q: "Can you build a list for just one area, like Whitefield or Peenya?", a: "Yes. Tell us the area, the kind of company and the role. If there aren't enough companies there to fill your list, we'll tell you before you order." },
        { q: "Do you have startup founders in Bangalore?", a: "Yes, founders are one of the roles we're asked for most. You can narrow it by company size and what the company does." },
        { q: "Do you have an office in Bangalore?", a: "No. We are based in Gurugram and work with clients across India by phone and Google Meet." },
        PRICE_FAQ,
        WRONG_FAQ,
        SAMPLE_FAQ,
      ]}
      ctaHeading="Who in Bangalore has been hard to reach?"
      ctaText="Tell us the role and the kind of company. We build 10 Bangalore leads to that brief, free."
      related={[
        { name: "Database providers in Delhi NCR", path: "/database-provider-delhi-ncr" },
        { name: "Database providers in Mumbai", path: "/database-provider-mumbai" },
        { name: "B2B database provider in India", path: "/b2b-database-provider-india" },
        { name: "CXO database India", path: "/cxo-database-india" },
      ]}
    />
  );
}

export function DatabaseProviderDelhiNCR() {
  return (
    <GuidePage
      path="/database-provider-delhi-ncr"
      eyebrow="Database provider in Delhi NCR"
      h1="B2B database provider for Delhi, Gurgaon and Noida"
      shortAnswer="VitalHawks is a B2B database provider based in Gurugram. We provide verified direct mobile numbers and work emails of decision-makers across Delhi, Gurgaon, Noida, Faridabad and Ghaziabad. Prices start at ₹29 per lead and go down to ₹24 on 10,000 leads. Your first 10 leads are free."
      offerLine="Not sure it would work for your market?"
      sections={[
        {
          h2: "Delhi NCR is five markets, not one",
          paras: [
            "Have you ever bought a Delhi NCR list and found that most of it was traders in one part of Delhi? A corporate head in Cyber City and a factory owner in Faridabad buy different things, for different reasons, and pick up the phone at different times of the day.",
            "This is our home market. We work from Gurugram, so when you say Udyog Vihar or Sector 63, we know which companies you mean.",
          ],
        },
        {
          h2: "Who you will find where",
          table: {
            head: ["Area", "Mostly", "People to ask for"],
            rows: [
              ["Gurgaon: Cyber City, Golf Course Road", "Head offices, consulting, finance, tech", "CXOs, marketing head, HR head"],
              ["Gurgaon: Udyog Vihar", "Exporters, IT and mid-sized firms", "Owner, MD, operations head"],
              ["Manesar", "Auto and engineering plants", "Plant head, purchase head, quality head"],
              ["Noida: Sectors 62, 63 and Expressway", "IT services, software, media", "Founder, IT head, sales head"],
              ["Greater Noida", "Electronics and appliance plants", "Plant head, supply chain head"],
              ["Delhi: Okhla, Connaught Place, Nehru Place", "Trading houses, services, IT resellers", "Owner, director"],
              ["Faridabad and Ghaziabad", "Engineering, steel and packaging", "Owner, MD, works manager"],
            ],
          },
        },
        {
          h2: "Looking for Gurgaon calling data?",
          paras: [
            "Many people search for that phrase and end up with a file of consumer numbers. If you sell to businesses, it won't help you. What you need is the direct mobile of the person who runs the department you sell to.",
            "That is all we do: business decision-makers, found for your brief.",
          ],
          links: [
            { name: "B2B calling data", path: "/b2b-calling-data" },
            { name: "Manufacturing database", path: "/manufacturing-database" },
            { name: "HR head database", path: "/hr-director-database" },
          ],
        },
      ]}
      faqs={[
        { q: "Can I get a list of companies in Gurgaon with contact numbers?", a: "Yes. Tell us the industry, company size and role. You get the companies with a named decision-maker, a direct mobile number and a work email for each." },
        { q: "Do you cover Noida and Greater Noida separately?", a: "Yes. You can ask for one city, one industrial area or the whole of NCR, and we mark the city against each contact." },
        { q: "Can we meet you in Gurugram?", a: "We're based here. Book a call first and we'll take it from there." },
        PRICE_FAQ,
        WRONG_FAQ,
        SAMPLE_FAQ,
      ]}
      ctaHeading="Which part of NCR do you want to start with?"
      ctaText="Tell us the area, the industry and the role. We build 10 leads to that brief, free, so you can call them this week."
      related={[
        { name: "Database providers in Bangalore", path: "/database-provider-bangalore" },
        { name: "Database providers in Mumbai", path: "/database-provider-mumbai" },
        { name: "B2B database provider in India", path: "/b2b-database-provider-india" },
        { name: "About VitalHawks", path: "/about" },
      ]}
    />
  );
}

export function DatabaseProviderMumbai() {
  return (
    <GuidePage
      path="/database-provider-mumbai"
      eyebrow="Database provider in Mumbai"
      h1="B2B database provider for Mumbai, Thane and Navi Mumbai"
      shortAnswer="VitalHawks provides verified contact details of decision-makers in Mumbai, Thane and Navi Mumbai, including finance heads, marketing heads and business owners. You choose the industry, company size and area, and we share their direct mobile numbers and work emails. Prices start at ₹29 per lead and go down to ₹24 on 10,000 leads. Your first 10 leads are free."
      offerLine="Not sure it would work for your market?"
      sections={[
        {
          h2: "In Mumbai, the name on the door is rarely the one who decides",
          paras: [
            "Mumbai has more head offices than almost anywhere in India. That is good news if you know who runs the budget. It's slow going if all you have is a wrong number in BKC and a job title that five people share.",
            "How many of your Mumbai calls end with 'please send an email'? It often means you reached someone who can't say yes.",
          ],
        },
        {
          h2: "Where the companies are, and who to ask for",
          table: {
            head: ["Area", "Mostly", "People to ask for"],
            rows: [
              ["BKC, Nariman Point", "Banks, funds, large head offices", "CFO, treasury head, risk head"],
              ["Lower Parel, Worli", "Media, agencies, consumer brands", "CMO, brand head, media head"],
              ["Andheri, SEEPZ, Powai", "IT, exports, production houses", "Founder, IT head, operations head"],
              ["Thane", "Engineering, pharma, real estate", "MD, plant head, sales head"],
              ["Navi Mumbai: Airoli, Mahape, Taloja", "IT parks, chemicals, warehousing", "Plant head, supply chain head, HR head"],
              ["Bhiwandi", "Warehouses and logistics", "Owner, warehouse head"],
            ],
          },
        },
        {
          h2: "If you sell to finance companies",
          paras: [
            "Titles in finance can mislead you. One lender's Head of Credit decides on software, another's only approves loans. Tell us what you sell and we'll look for the person who owns that decision, not just a matching title.",
          ],
          links: [
            { name: "Financial services contacts", path: "/financial-services" },
            { name: "Insurance contact data", path: "/insurance-contact-data" },
            { name: "CFO database", path: "/cfo-database" },
            { name: "Real estate database", path: "/real-estate-database" },
          ],
        },
      ]}
      faqs={[
        { q: "Can you find finance and risk heads at private lenders?", a: "Yes. You can ask for credit, risk, treasury or finance heads, and leave out public sector banks if you don't sell to them." },
        { q: "Do you cover Thane and Navi Mumbai too?", a: "Yes. Ask for one or all three. We mark the city against each contact so your team can plan visits." },
        { q: "Do you have an office in Mumbai?", a: "No. We are based in Gurugram and work with clients across India by phone and Google Meet." },
        PRICE_FAQ,
        WRONG_FAQ,
        SAMPLE_FAQ,
      ]}
      ctaHeading="Whose number in Mumbai would change your month?"
      ctaText="Tell us the role and the kind of company. We build 10 Mumbai leads to that brief, free."
      related={[
        { name: "Database providers in Delhi NCR", path: "/database-provider-delhi-ncr" },
        { name: "Database providers in Bangalore", path: "/database-provider-bangalore" },
        { name: "B2B database provider in India", path: "/b2b-database-provider-india" },
        { name: "Company database India", path: "/company-database-india" },
      ]}
    />
  );
}
