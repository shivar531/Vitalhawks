// ---------------------------------------------------------------------------
// VitalHawks — SEO page configuration
//
// This is the ONLY file you edit when you add or change a page.
// The build script reads this and generates a real HTML file for each entry,
// with its own canonical / title / description baked into the served HTML.
//
// RULES:
//   - `path` must match the route in App.jsx EXACTLY, including capitalisation
//   - every page needs a DIFFERENT title and description — that is the point
//   - `noindex: true` = page is generated but kept out of the sitemap and
//     tagged noindex (for utility routes that shouldn't be search results)
// ---------------------------------------------------------------------------

// One host, everywhere. Your current canonical uses www, so we keep www.
export const SITE_URL = 'https://www.vitalhawks.com'

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`

export const pages = [
  // --- core ----------------------------------------------------------------
  {
    path: '/',
    title: 'Custom B2B Lead Lists, Hand-Verified | VitalHawks',
    description:
      'Verified decision-maker contact data — direct mobile numbers and work emails at 95% accuracy, delivered within 48 hours.',
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/Pricing',
    title: 'Pricing | $1.25 per Verified B2B Lead, No Seat Fees | VitalHawks',
    description:
      '$1.25 per hand-verified B2B lead on the 3,000-lead plan, priced in USD. Work emails and direct mobiles, 95% accuracy at delivery, no seats or credits. Try 10 free leads first.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/SampleList',
    title: 'Free Sample List | Verified B2B Contacts — VitalHawks',
    description:
      'Request a free sample of verified decision-maker contacts before you buy. See the accuracy of our direct mobile numbers and work emails for yourself.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/Industries',
    title: 'B2B Contact Data by Industry | VitalHawks',
    description:
      'Verified decision-maker contact lists built for specific industries — financial services, insurance, manufacturing, pharma, healthcare, IT and real estate.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/Plan',
    title: 'Plans & Packages | VitalHawks Contact Data',
    description:
      'Choose a contact data package that fits your outbound volume — one-off lists or ongoing monthly delivery of verified decision-maker contacts.',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/Contact',
    title: 'Contact VitalHawks | Request Verified B2B Contact Data',
    description:
      'Tell us your target roles, industry and geography, and get a verified contact list back within 48 hours. Email info@vitalhawks.com or message us on WhatsApp.',
    priority: '0.7',
    changefreq: 'yearly',
  },

  // --- trust ---------------------------------------------------------------
  {
    path: '/Client',
    title: 'Our Clients | VitalHawks B2B Contact Data',
    description:
      'The sales and marketing teams that rely on VitalHawks for verified decision-maker contact data.',
    priority: '0.6',
    changefreq: 'monthly',
  },
  {
    path: '/testimonials',
    title: 'Client Testimonials | VitalHawks Contact Data',
    description:
      'What clients say about working with VitalHawks — data accuracy, turnaround time, and how our contact lists perform in real outbound campaigns.',
    priority: '0.6',
    changefreq: 'monthly',
  },
  {
    path: '/Privacy',
    title: 'Privacy Policy | VitalHawks',
    description:
      'How VitalHawks collects, processes and protects data, aligned with CCPA, GDPR and DPDP requirements.',
    priority: '0.3',
    changefreq: 'yearly',
  },

  // --- utility (generated, but kept out of search) --------------------------
  {
    path: '/Popupform',
    title: 'Request Contact Data | VitalHawks',
    description: 'Enquiry form for requesting verified B2B contact data from VitalHawks.',
    noindex: true,
  },

  // --- industry pages ------------------------------------------------------
  {
    path: '/financial-services',
    title: 'Financial Services Contact Database | VitalHawks',
    description:
      'Verified contacts of decision-makers at banks, lenders, fintechs and financial services firms. Direct mobiles and work emails, 95% accuracy, 48-hour delivery.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/insurance-contact-data',
    title: 'Insurance Contact Data | Verified Decision-Makers',
    description:
      'Verified contact data for insurers, brokers and insurtech decision-makers. Direct mobile numbers and work emails at 95% accuracy, delivered in 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/manufacturing-database',
    title: 'Manufacturing Company Database | Verified Contacts',
    description:
      'Reach plant heads, operations leaders and procurement decision-makers at manufacturers. Verified direct mobiles and work emails, delivered within 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/pharmaceutical-database',
    title: 'Pharmaceutical Company Database | VitalHawks',
    description:
      'Verified decision-maker contacts at pharmaceutical manufacturers, formulators and distributors. Direct mobiles and work emails at 95% accuracy.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/healthcare-database',
    title: 'Healthcare Database | Hospital Decision-Maker Contacts',
    description:
      'Verified contacts of hospital administrators, procurement heads and clinical decision-makers. Direct mobile numbers and work emails, 48-hour delivery.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/it-company-database',
    title: 'IT Company Database | Verified Tech Decision-Makers',
    description:
      'Verified contacts at IT services firms, SaaS companies and technology providers. Direct mobiles and work emails of decision-makers, delivered in 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/real-estate-database',
    title: 'Real Estate Database | Verified Developer Contacts',
    description:
      'Verified contacts of developers, builders and real estate decision-makers. Direct mobile numbers and work emails at 95% accuracy, 48-hour turnaround.',
    priority: '0.9',
    changefreq: 'monthly',
  },

  // --- service / value pages -----------------------------------------------
  {
    path: '/done-for-you-lead-lists',
    title: 'Done-for-You B2B Lead Lists | VitalHawks',
    description:
      'Stop your reps building lists. VitalHawks delivers done-for-you verified prospect lists — direct mobile numbers and work emails at 95% accuracy, next morning. No seats, no credits.',
    priority: '0.9',
    changefreq: 'monthly',
  },

  // --- role / seniority pages ----------------------------------------------
  {
    path: '/cfo-database',
    title: 'CFO Database | Verified CFO & Finance Head Contacts',
    description:
      'Verified CFO and finance head contacts — direct mobile numbers and work emails at 95% accuracy. Over 31,000 CFO contacts delivered in 12 months.',
    priority: '1.0',
    changefreq: 'monthly',
  },
  {
    path: '/ceo-database',
    title: 'CEO Database | Verified Founder & CEO Contacts',
    description:
      'Verified founder, co-founder and CEO contacts — direct mobiles and work emails. Over 50,000 founder contacts delivered in the last 12 months.',
    priority: '1.0',
    changefreq: 'monthly',
  },
  {
    path: '/cio-database',
    title: 'CIO Database | Verified CIO & CTO Contacts',
    description:
      'Verified CIO, CTO and technology head contacts — direct mobile numbers and work emails. Over 22,000 CTO contacts delivered in the last 12 months.',
    priority: '1.0',
    changefreq: 'monthly',
  },
  {
    path: '/hr-director-database',
    title: 'HR Director Database | Verified HR Head Contacts',
    description:
      'Verified HR director and people leader contacts. Direct mobile numbers and work emails at 95% accuracy, delivered within 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/procurement-head-database',
    title: 'Procurement Head Database | Verified Buyer Contacts',
    description:
      'Verified procurement head and purchase decision-maker contacts across enterprises. Direct mobiles and work emails, 95% accuracy, 48-hour delivery.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/cmo-database',
    title: 'CMO Database | Verified CMO & Marketing Head Contacts',
    description:
      'Verified CMO and marketing head contacts — direct mobile numbers and work emails at 95% accuracy, delivered next morning.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/sales-head-database',
    title: 'Sales Head Database | VP Sales & CRO Contacts',
    description:
      'Verified sales head, VP Sales and CRO contacts — direct mobile numbers and work emails at 95% accuracy, delivered next morning.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/coo-database',
    title: 'COO Database | Verified COO & Operations Head Contacts',
    description:
      'Verified COO and operations head contacts — direct mobile numbers and work emails at 95% accuracy, delivered next morning.',
    priority: '0.9',
    changefreq: 'monthly',
  },

  // --- answer pages (buyer questions) --------------------------------------
  {
    path: '/buy-b2b-lead-list',
    title: "Buy a Custom B2B Lead List | Verified Direct Mobiles at $1.25 a Lead",
    description:
      "Buy a B2B lead list built around hand-verified direct mobile numbers of decision-makers, with work emails. Wrong mobiles replaced free, US mobiles DNC-checked. 10 free leads.",
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/b2b-data-uae',
    title: "UAE B2B Lead Lists | Verified Direct Mobiles at $1.25 a Lead",
    description:
      "Custom UAE B2B lists built around hand-verified direct mobile numbers of decision-makers, with work emails, by industry, emirate and job title. $1.25 a lead, 10 free leads.",
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/b2b-data-uk',
    title: "UK B2B Lead Lists | Verified Direct Mobiles at $1.25 a Lead",
    description:
      "Custom UK B2B lists built around hand-verified direct mobile numbers of decision-makers, with work emails, by industry, region and job title. $1.25 a lead, 10 free leads.",
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/b2b-lead-list-pricing',
    title: "B2B Lead List Pricing: What a Verified Direct Mobile Costs | VitalHawks",
    description:
      "How much does a B2B lead list cost? Seat, credit, bulk and custom pricing compared. VitalHawks: $1.25 per lead with a hand-verified direct mobile and work email. 10 free.",
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/custom-lead-list-vs-database',
    title: "Custom Lead List vs B2B Database: Which Fits? | VitalHawks",
    description:
      "Database subscription or a custom list built around verified direct mobile numbers? Pricing, seats, who checks the numbers and what you own. Custom lists at $1.25 a lead.",
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/sales-navigator-email-list',
    title: "Sales Navigator Leads With Direct Mobiles & Emails | $1.25 a Lead",
    description:
      "Sales Navigator shows no mobile numbers or work emails and has no export. Send us the same filters and get hand-verified direct mobiles and emails at $1.25 a lead. 10 free.",
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/verified-email-accuracy',
    title: "What 95% Verified Accuracy Means for Mobile Numbers and Emails | VitalHawks",
    description:
      "What 'verified' and '95% accuracy' mean for direct mobile numbers and work emails, why contacts go stale, what bounce rate to expect, and a 5-step test for any list.",
    priority: '0.8',
    changefreq: 'monthly',
  },
  // --- competitor comparison pages -----------------------------------------
  {
    path: '/apollo-alternative',
    title: 'Apollo.io Alternative | Hand-Verified Leads at $1.25 Each',
    description:
      'Apollo limits mobile reveals and leaves the cleanup to you. VitalHawks delivers hand-verified direct mobiles and work emails at 95% accuracy, in 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/lusha-alternative',
    title: 'Lusha Alternative | Hand-Verified Leads at $1.25 Each',
    description:
      'A done-for-you Lusha alternative — verified direct mobile numbers and work emails of decision-makers, no seat fees, delivered within 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/zoominfo-alternative',
    title: 'ZoomInfo Alternative | Hand-Verified Leads at $1.25 Each',
    description:
      'ZoomInfo starts around $15,000 a year on an annual contract. VitalHawks delivers verified decision-maker contacts at $1.25 per lead, no contract, 95% accuracy.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/rocketreach-alternative',
    title: 'RocketReach Alternative | Hand-Verified Leads at $1.25 Each',
    description:
      'A RocketReach alternative for B2B sales teams — human-verified direct mobiles and work emails, 95% accuracy, delivered as a ready-to-use list in 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/signalhire-alternative',
    title: 'SignalHire Alternative | Hand-Verified Leads at $1.25 Each',
    description:
      'A done-for-you SignalHire alternative — verified decision-maker mobile numbers and work emails at 95% accuracy, delivered in 48 hours with no credit system.',
    priority: '0.9',
    changefreq: 'monthly',
  },

  // --- competitor comparison pages (batch 2) -------------------------------
  {
    path: '/cognism-alternative',
    title: 'Cognism Alternative | Hand-Verified Leads at $1.25 Each',
    description:
      'A done-for-you Cognism alternative for B2B sales teams — hand-verified direct mobiles and work emails at 95% accuracy, delivered next morning. No seats, no credits.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/seamless-ai-alternative',
    title: 'Seamless.AI Alternative | Hand-Verified Leads at $1.25 Each',
    description:
      'A done-for-you Seamless.AI alternative for B2B sales teams — hand-verified direct mobiles and work emails, no credits to burn, delivered next morning at 95% accuracy.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/uplead-alternative',
    title: 'UpLead Alternative | Hand-Verified Leads at $1.25 Each',
    description:
      'A done-for-you UpLead alternative for B2B sales teams — hand-verified direct mobiles and work emails delivered as a finished list at 95% accuracy, next morning.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/kaspr-alternative',
    title: 'Kaspr Alternative | Hand-Verified Leads at $1.25 Each',
    description:
      'A done-for-you Kaspr alternative for B2B sales teams — a full hand-verified list of decision-maker mobiles and emails, no per-profile LinkedIn reveals or credits.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/ampliz-alternative',
    title: 'Ampliz Alternative | Hand-Verified Leads at $1.25 Each',
    description:
      'A done-for-you Ampliz alternative for B2B sales teams — hand-verified direct mobiles and work emails delivered to your brief at 95% accuracy, no platform to run.',
    priority: '0.9',
    changefreq: 'monthly',
  },

  // --- industry pages (batch 2) --------------------------------------------
  {
    path: '/saas-companies-database',
    title: 'SaaS Company Database | Verified Decision-Maker Contacts',
    description:
      'Verified contacts of decision-makers at SaaS and software companies — direct mobiles and work emails of founders, sales, marketing and growth leaders. 95% accuracy, 48-hour delivery.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/cybersecurity-companies-database',
    title: 'Cybersecurity Company Database | Verified CISO Contacts',
    description:
      'Verified contacts across the cybersecurity space — direct mobiles and work emails of CISOs, security heads and decision-makers at security vendors and enterprises. 95% accuracy, 48-hour delivery.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/logistics-database',
    title: 'Logistics & Supply Chain Database | Verified Contacts',
    description:
      'Verified contacts of founders, operations and supply chain leaders at logistics, 3PL, freight and warehousing companies. Direct mobiles and work emails, 95% accuracy, 48-hour delivery.',
    priority: '0.9',
    changefreq: 'monthly',
  },

  // --- competitor comparison pages (batch 3) -------------------------------
  {
    path: '/clearbit-alternative',
    title: 'Clearbit Alternative | Hand-Verified Leads at $1.25 Each',
    description:
      'A done-for-you Clearbit alternative for B2B sales teams — hand-verified direct mobiles and work emails of net-new decision-makers, not just enrichment. 95% accuracy, next morning.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/hunter-alternative',
    title: 'Hunter.io Alternative | Hand-Verified Leads at $1.25 Each',
    description:
      'A done-for-you Hunter.io alternative for B2B sales teams — hand-verified work emails and direct mobile numbers of the right decision-makers, not just email guesses. 95% accuracy, next morning.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/snov-io-alternative',
    title: 'Snov.io Alternative | Hand-Verified Leads at $1.25 Each',
    description:
      'A done-for-you Snov.io alternative for B2B sales teams — hand-verified direct mobiles and work emails delivered as a finished list, no credits to manage. 95% accuracy, next morning.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/adapt-io-alternative',
    title: 'Adapt.io Alternative | Hand-Verified Leads at $1.25 Each',
    description:
      'A done-for-you Adapt.io alternative for B2B sales teams — hand-verified direct mobiles and work emails delivered as a finished list, no credits or extensions to run. 95% accuracy, next morning.',
    priority: '0.9',
    changefreq: 'monthly',
  },
]
