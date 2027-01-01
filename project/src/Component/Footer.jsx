import React from "react";
import { Link } from "react-router-dom";
import logo from "./photos/finalewhite_1.webp";

// Route strings must match seo-pages.mjs EXACTLY, including capitalisation.
const mainLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Pricing", path: "/Pricing" },
  { name: "Plans & packages", path: "/Pricing#plans" },
  { name: "Get 10 free leads", path: "/SampleList" },
  { name: "Industries", path: "/Industries" },
  { name: "Lead generation", path: "/lead-generation" },
  { name: "Clients & testimonials", path: "/testimonials" },
  { name: "Contact", path: "/Contact" },
  { name: "Privacy Policy", path: "/Privacy" },
];

const seoSections = [
  {
    heading: "Data in India",
    links: [
      { name: "B2B database provider in India", path: "/b2b-database-provider-india" },
      { name: "Company database India", path: "/company-database-india" },
      { name: "CXO database India", path: "/cxo-database-india" },
      { name: "B2B calling data", path: "/b2b-calling-data" },
      { name: "Business email list", path: "/business-email-list" },
      { name: "Database provider Bangalore", path: "/database-provider-bangalore" },
      { name: "Database provider Delhi NCR", path: "/database-provider-delhi-ncr" },
      { name: "Database provider Mumbai", path: "/database-provider-mumbai" },
    ],
  },
  {
    heading: "By industry",
    links: [
      { name: "Financial services", path: "/financial-services" },
      { name: "Insurance", path: "/insurance-contact-data" },
      { name: "Business insurance leads", path: "/business-insurance-leads" },
      { name: "Manufacturing", path: "/manufacturing-database" },
      { name: "Pharmaceutical", path: "/pharmaceutical-database" },
      { name: "Healthcare", path: "/healthcare-database" },
      { name: "IT companies", path: "/it-company-database" },
      { name: "Real estate", path: "/real-estate-database" },
      { name: "SaaS companies", path: "/saas-companies-database" },
      { name: "Cybersecurity", path: "/cybersecurity-companies-database" },
      { name: "Logistics & supply chain", path: "/logistics-database" },
      { name: "Ecommerce & D2C brands", path: "/ecommerce-database" },
    ],
  },
  {
    heading: "By role",
    links: [
      { name: "CFO & finance heads", path: "/cfo-database" },
      { name: "CEOs & founders", path: "/ceo-database" },
      { name: "CIOs & CTOs", path: "/cio-database" },
      { name: "CMO & marketing heads", path: "/cmo-database" },
      { name: "COO & operations heads", path: "/coo-database" },
      { name: "Sales heads", path: "/sales-head-database" },
      { name: "HR directors", path: "/hr-director-database" },
      { name: "Procurement heads", path: "/procurement-head-database" },
    ],
  },
  {
    heading: "Guides for buyers",
    links: [
      { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
      { name: "Buy a custom B2B lead list", path: "/buy-b2b-lead-list" },
      { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
      { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
      { name: "Our 100% accuracy guarantee", path: "/verified-email-accuracy" },
      { name: "Sales Navigator leads with mobiles", path: "/sales-navigator-email-list" },
      { name: "Done-for-you lead lists", path: "/done-for-you-lead-lists" },
      { name: "UK B2B lead lists", path: "/b2b-data-uk" },
      { name: "UAE B2B lead lists", path: "/b2b-data-uae" },
      { name: "Saudi Arabia B2B lead lists", path: "/b2b-data-saudi-arabia" },
      { name: "US cold-calling rules for mobiles", path: "/b2b-cold-calling-mobile-rules" },
      { name: "Business contact vs landline number", path: "/direct-dial-vs-mobile" },
      { name: "Fiverr lead list vs data provider", path: "/fiverr-lead-list-vs-data-provider" },
      { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
      { name: "How to build a prospect list", path: "/how-to-build-a-prospect-list" },
      { name: "B2B contact lists by role", path: "/b2b-contact-lists-by-role" },
      { name: "Waterfall enrichment vs team-verified data", path: "/waterfall-enrichment-vs-hand-verified" },
      { name: "Lead lists for agencies", path: "/lead-lists-for-agencies" },
    ],
  },
  {
    heading: "Compare",
    links: [
      { name: "Dun & Bradstreet alternative", path: "/dun-and-bradstreet-alternative" },
      { name: "Denave alternative", path: "/denave-alternative" },
      { name: "Apollo.io alternative", path: "/apollo-alternative" },
      { name: "Lusha alternative", path: "/lusha-alternative" },
      { name: "ZoomInfo alternative", path: "/zoominfo-alternative" },
      { name: "RocketReach alternative", path: "/rocketreach-alternative" },
      { name: "SignalHire alternative", path: "/signalhire-alternative" },
      { name: "Cognism alternative", path: "/cognism-alternative" },
      { name: "Seamless.AI alternative", path: "/seamless-ai-alternative" },
      { name: "UpLead alternative", path: "/uplead-alternative" },
      { name: "Kaspr alternative", path: "/kaspr-alternative" },
      { name: "Ampliz alternative", path: "/ampliz-alternative" },
      { name: "Clearbit alternative", path: "/clearbit-alternative" },
      { name: "Hunter.io alternative", path: "/hunter-alternative" },
      { name: "Snov.io alternative", path: "/snov-io-alternative" },
      { name: "Adapt.io alternative", path: "/adapt-io-alternative" },
      { name: "Clay alternative", path: "/clay-alternative" },
    ],
  },
];

const linkClass =
  "text-soft hover:text-ink focus-visible:text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-line rounded-sm transition";

const headingClass =
  "text-base text-ink mb-4 !tracking-normal ![font-stretch:100%]";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-plum bg-plum px-4 sm:px-6 lg:px-8 py-12 border-t border-line">
      <div className="max-w-[1136px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 flex flex-col items-start gap-3 ">
            <Link
              to="/"
              className="focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-line rounded-sm"
            >
              <img
                src={logo}
                alt="VitalHawks Logo"
                className="h-12 w-auto object-contain opacity-90"
              />
            </Link>
            <p className="text-sm text-mute leading-relaxed max-w-xs">
              Verified decision-maker contact data — direct mobiles and work
              emails, up to 2,000 fresh contacts delivered a day.
            </p>
          </div>

          <div className="md:col-span-4 ">
            <h2 className={headingClass}>Company</h2>
            <nav aria-label="Footer navigation">
              <ul className="flex flex-col gap-2.5 text-sm">
                {mainLinks.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className={linkClass}>
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="md:col-span-4 ">
            <h2 className={headingClass}>Get in touch</h2>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <a href="mailto:info@vitalhawks.com" className={linkClass}>
                  info@vitalhawks.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/113018113/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Follow us on LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-line grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {seoSections.map((section) => (
            <div key={section.heading} className="">
              <h2 className={headingClass}>{section.heading}</h2>
              <ul className="flex flex-col gap-2.5 text-sm">
                {section.links.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className={linkClass}>
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-line mt-10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-mute">
          <p>© 2025–{year} VitalHawks. All rights reserved.</p>
          <p className="text-center sm:text-right">
            US mobiles checked for Do Not Call. CCPA opt-outs honored. GDPR aligned.
          </p>
        </div>
      </div>
    </footer>
  );
}
