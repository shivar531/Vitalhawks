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
    lastmod: '2026-12-22',
    title: 'Direct Mobile Numbers of B2B Decision-Makers | VitalHawks',
    description:
      'Human-verified direct mobiles and work emails of B2B decision-makers. 100% accuracy guarantee: wrong numbers replaced free. US mobiles DNC-checked. 10 free.',
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/Pricing',
    lastmod: '2026-12-22',
    title: 'Pricing: ₹29 per Lead with Mobile + Email | VitalHawks',
    description:
      '₹29 per lead for India contacts, down to ₹24 on 10,000 leads; ₹36 for international contacts. Each lead has a direct mobile and work email. Try 10 free leads.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/lead-generation',
    lastmod: '2026-12-12',
    title: 'B2B Lead Generation & Appointment Setting | VitalHawks',
    description:
      'B2B appointment setting for Indian, US, UK and UAE teams: we book meetings with buyers who have a real need and join each call to introduce them.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/creative-services',
    lastmod: '2026-12-12',
    title: 'CRM & ABM Campaign Creatives | VitalHawks',
    description:
      'VitalHawks designs CRM and ABM creatives: on-brand infographic images for email, WhatsApp and account-based marketing campaigns, in monthly batches or bulk.',
    priority: '0.6',
    changefreq: 'monthly',
  },
  {
    path: '/SampleList',
    lastmod: '2026-12-22',
    title: 'Get 10 Free B2B Leads with Direct Mobiles | VitalHawks',
    description:
      'Tell us who you sell to and get 10 decision-makers with human-verified direct mobiles and work emails, free. US mobiles DNC-checked. Full lists from ₹24 a lead.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/Industries',
    lastmod: '2026-12-12',
    title: 'B2B Contact Data by Industry | VitalHawks',
    description:
      'Verified decision-maker contact lists built for specific industries — financial services, insurance, manufacturing, pharma, healthcare, IT and real estate.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/Contact',
    lastmod: '2026-12-22',
    title: 'Contact VitalHawks | Verified B2B Contact Data',
    description:
      'Tell us your target roles, industry and geography, and get verified contacts back, up to 2,000 a day. Email info@vitalhawks.com or message us on WhatsApp.',
    priority: '0.7',
    changefreq: 'yearly',
  },
  {
    path: '/about',
    lastmod: '2026-12-12',
    title: 'About VitalHawks | Founded by Shiva Rathi, Gurugram',
    description:
      'Why Shiva Rathi started VitalHawks in Gurugram: human-verified direct mobile numbers and work emails of decision-makers for sales teams in India, the US, UK and UAE.',
    priority: '0.6',
    changefreq: 'monthly',
  },

  // --- trust ---------------------------------------------------------------
  {
    path: '/testimonials',
    lastmod: '2026-12-12',
    title: 'Clients & Testimonials | VitalHawks',
    description:
      'The B2B teams that use VitalHawks and what they say about the data: human-verified direct mobiles and work emails, built to their exact target.',
    priority: '0.6',
    changefreq: 'monthly',
  },
  {
    path: '/Privacy',
    lastmod: '2026-12-12',
    title: 'Privacy Policy | VitalHawks',
    description:
      'How VitalHawks handles personal data under GDPR, UK GDPR and PECR, CCPA, the UAE PDPL and India\'s DPDP Act, including US DNC and UK TPS/CTPS checks.',
    priority: '0.3',
    changefreq: 'yearly',
  },

  // --- utility (generated, but kept out of search) --------------------------
  {
    path: '/Popupform',
    lastmod: '2026-12-12',
    title: 'Request Contact Data | VitalHawks',
    description: 'Enquiry form for requesting verified B2B contact data from VitalHawks.',
    noindex: true,
  },

  // --- industry pages ------------------------------------------------------
  {
    path: '/financial-services',
    lastmod: '2026-12-22',
    title: 'Financial Services Contacts, Direct Mobiles | VitalHawks',
    description:
      'Direct mobiles of CFOs, founders and finance leaders at lenders, fintechs and insurers in India, the US, UK and UAE, human-verified with work emails. From ₹24 a lead.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/insurance-contact-data',
    lastmod: '2026-12-22',
    title: 'Insurance Contact Data, Direct Mobiles | VitalHawks',
    description:
      'Verified contact data for insurers, brokers and insurtech decision-makers. Direct mobiles and work emails, 100% accuracy guarantee, up to 2,000 delivered a day.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/business-insurance-leads',
    lastmod: '2026-12-23',
    title: 'Business Insurance Leads India, CFO & HR Mobiles | VitalHawks',
    description:
      'Selling group health, cyber or liability cover? Get direct mobiles and emails of the CFOs, HR heads and founders who decide. First 10 free, then from ₹24 a lead.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/manufacturing-database',
    lastmod: '2026-12-22',
    title: 'Manufacturing Database, Direct Mobiles from ₹24 | VitalHawks',
    description:
      'Direct mobile numbers of plant, operations and quality heads at Indian, US, UK and UAE manufacturers, human-verified with work emails. 10 free leads, then from ₹24.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/pharmaceutical-database',
    lastmod: '2026-12-22',
    title: 'Pharma Database, Direct Mobiles from ₹24 | VitalHawks',
    description:
      'Direct mobiles of R&D, QA/QC, regulatory and plant heads at Indian, US, UK and UAE pharma companies, human-verified with work emails. 10 free leads, then from ₹24.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/healthcare-database',
    lastmod: '2026-12-22',
    title: 'Healthcare Contacts, Direct Mobiles from ₹24 | VitalHawks',
    description:
      'Direct mobile numbers of hospital directors, healthcare CIOs and procurement heads in India, the US, UK and UAE, human-verified with work emails. From ₹24 a lead.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/it-company-database',
    lastmod: '2026-12-22',
    title: 'IT Services Company Database, Mobiles | VitalHawks',
    description:
      'Direct mobiles and verified work emails of decision-makers at IT services firms, MSPs and system integrators in India, the US, UK and UAE. From ₹24 a lead. 10 free.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/real-estate-database',
    lastmod: '2026-12-22',
    title: 'Real Estate Database, Direct Mobiles | VitalHawks',
    description:
      'Verified contacts of developers, builders and real estate decision-makers. Direct mobiles and work emails, 100% accuracy guarantee, up to 2,000 delivered a day.',
    priority: '0.9',
    changefreq: 'monthly',
  },

  // --- service / value pages -----------------------------------------------
  {
    path: '/done-for-you-lead-lists',
    lastmod: '2026-12-22',
    title: 'Done-for-You B2B Lead Lists from ₹24 | VitalHawks',
    description:
      'Done-for-you B2B lists built around verified direct mobiles of decision-makers, with work emails. Wrong mobiles replaced free, US mobiles DNC-checked. From ₹24.',
    priority: '0.9',
    changefreq: 'monthly',
  },

  // --- role / seniority pages ----------------------------------------------
  {
    path: '/cfo-database',
    lastmod: '2026-12-31',
    title: 'CFO Database India: Direct Mobile Numbers | VitalHawks',
    description:
      'CFO contact list for India with direct mobile numbers, each checked by a person. US, UK and UAE too. Wrong numbers replaced free. From ₹24, 10 free to test.',
    priority: '1.0',
    changefreq: 'monthly',
  },
  {
    path: '/ceo-database',
    lastmod: '2026-12-31',
    title: 'CEO Database India: Founder Mobile Numbers | VitalHawks',
    description:
      'Direct contact numbers of CEOs, founders and directors in India, checked by a person. US, UK and UAE too. Wrong numbers replaced free. From ₹24, 10 free.',
    priority: '1.0',
    changefreq: 'monthly',
  },
  {
    path: '/cio-database',
    lastmod: '2026-12-12',
    title: 'CIO Database, Direct Mobiles of CIOs | VitalHawks',
    description:
      'Verified CIO, CTO and technology head contacts — direct mobile numbers and work emails. Over 80,000 CTO and CIO contacts delivered in the last 12 months.',
    priority: '1.0',
    changefreq: 'monthly',
  },
  {
    path: '/hr-director-database',
    lastmod: '2026-12-22',
    title: 'HR Director Database, Direct Mobiles | VitalHawks',
    description:
      'Verified HR director and people leader contacts. Direct mobiles and work emails, 100% accuracy guarantee, up to 2,000 fresh contacts delivered a day.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/procurement-head-database',
    lastmod: '2026-12-22',
    title: 'Procurement Head Database, Mobiles | VitalHawks',
    description:
      'Verified procurement head and purchase decision-maker contacts across enterprises. Direct mobiles and work emails, 100% accuracy guarantee, up to 2,000 a day.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/cmo-database',
    lastmod: '2026-12-22',
    title: 'CMO Database, Direct Mobiles of CMOs | VitalHawks',
    description:
      'Verified CMO and marketing head contacts — direct mobile numbers and work emails, 100% accuracy guarantee, up to 2,000 fresh contacts delivered a day.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/sales-head-database',
    lastmod: '2026-12-22',
    title: 'Sales Head Database, VP Sales & CRO Mobiles | VitalHawks',
    description:
      'Direct mobiles of sales heads, VPs of Sales and CROs in India, the US, UK and UAE, human-verified with work emails. US mobiles DNC-checked. From ₹24 a lead, 10 free.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/coo-database',
    lastmod: '2026-12-22',
    title: 'COO Database, Direct Mobiles of COOs | VitalHawks',
    description:
      'Verified COO and operations head contacts — direct mobile numbers and work emails, 100% accuracy guarantee, up to 2,000 fresh contacts delivered a day.',
    priority: '0.9',
    changefreq: 'monthly',
  },

  // --- answer pages (buyer questions) --------------------------------------
  {
    path: '/buy-b2b-lead-list',
    lastmod: '2026-12-22',
    title: 'Buy a Custom B2B Lead List, Mobiles from ₹24 | VitalHawks',
    description:
      "Buy a B2B lead list built around human-verified direct mobile numbers of decision-makers, with work emails. Wrong mobiles replaced free, US mobiles DNC-checked. 10 free leads.",
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/b2b-data-uae',
    lastmod: '2026-12-22',
    title: "Dubai & Abu Dhabi B2B Lead Lists, Direct Mobiles | VitalHawks",
    description:
      'B2B lists for Dubai, Abu Dhabi and the wider UAE, built around human-verified direct mobiles of decision-makers, with work emails. $0.40 a lead, 10 free leads.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/b2b-data-saudi-arabia',
    lastmod: '2026-12-22',
    title: "Saudi Arabia B2B Lead Lists, Direct Mobiles | VitalHawks",
    description:
      'Custom B2B lists for Riyadh, Jeddah and the rest of Saudi Arabia, built around human-verified direct mobiles of decision-makers, with work emails. $0.40 a lead.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/b2b-cold-calling-mobile-rules',
    lastmod: '2026-12-12',
    title: "Can You Cold Call Cell Phones B2B? US Rules for 2026 | VitalHawks",
    description:
      "When a B2B cold call to a US mobile is allowed, what the TCPA and Do Not Call rules cover, and what changed on 25 November 2026. Plain words, not legal advice.",
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/b2b-data-uk',
    lastmod: '2026-12-22',
    title: "UK B2B Lead Lists, TPS/CTPS-Checked Mobiles | VitalHawks",
    description:
      'Custom UK B2B lists built around human-verified direct mobiles of decision-makers, checked against TPS and CTPS, with work emails. $0.40 a lead, 10 free leads.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/b2b-lead-list-pricing',
    lastmod: '2026-12-22',
    title: "B2B Lead List Pricing: Cost per Mobile | VitalHawks",
    description:
      'What does a B2B lead list cost? Seat, credit, bulk and custom pricing compared. VitalHawks: ₹29 a lead for India, ₹36 international, mobile + email. 10 free.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/mobile-number-providers-compared',
    lastmod: '2026-12-22',
    title: "Mobile Number Data Providers Compared | VitalHawks",
    description:
      'Where to buy direct mobile numbers: how Apollo, Cognism, Lusha, Kaspr, UpLead and RocketReach charge for phones vs a human-verified list at $0.40 a lead.',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/direct-dial-vs-mobile',
    lastmod: '2026-12-12',
    title: "Direct Dial vs Mobile Number vs Switchboard | VitalHawks",
    description:
      "What a direct dial, a direct mobile and a switchboard number each reach, which one gets you the decision-maker, and how to check a phone list before you buy.",
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/executive-mobile-numbers',
    lastmod: '2026-12-18',
    title: "Executive Phone Numbers: CEO & CFO Mobiles | VitalHawks",
    description:
      "Find CEO, CFO and C-suite direct mobile numbers: tool credits vs list sellers vs human-verified lists, and how to test first. From ₹24 a lead, 10 free.",
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/how-to-build-a-prospect-list',
    lastmod: '2026-12-12',
    title: "How to Build a B2B Prospect List, Step by Step | VitalHawks",
    description:
      "Build a B2B prospect list that reaches decision-makers: define your target, find the right people, get direct mobiles and work emails, and verify before you call.",
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/b2b-contact-lists-by-role',
    lastmod: '2026-12-22',
    title: "B2B Contact Lists by Job Title, with Mobiles | VitalHawks",
    description:
      'Contact lists of CEOs, CFOs, CIOs, CMOs, COOs, HR, procurement and sales heads, each with a direct mobile and work email. From ₹24 a lead, 10 free to test.',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/waterfall-enrichment-vs-hand-verified',
    lastmod: '2026-12-12',
    title: "Waterfall Enrichment vs Human-Verified Data | VitalHawks",
    description:
      "Waterfall enrichment fills in more rows; human verification checks each mobile and email is right. How they differ and how to test both before you buy.",
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/lead-lists-for-agencies',
    lastmod: '2026-12-22',
    title: "White-Label Lead Lists for Agencies, Built per Client | VitalHawks",
    description:
      'A separate list for each client, with direct mobiles and verified work emails, white-label on request. From ₹24 a lead, no seats, 10 free leads to test.',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/custom-lead-list-vs-database',
    lastmod: '2026-12-22',
    title: "Custom Lead List vs B2B Database: Which Fits? | VitalHawks",
    description:
      'Database subscription or a custom list built around verified direct mobiles? Pricing, seats, who checks the numbers and what you own. Custom lists at $0.40.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/sales-navigator-email-list',
    lastmod: '2026-12-22',
    title: "Sales Navigator Leads with Direct Mobiles | VitalHawks",
    description:
      'Sales Navigator shows no mobile numbers or work emails and has no export. Send us the same filters and get human-verified mobiles and emails from ₹24 a lead.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/verified-email-accuracy',
    lastmod: '2026-12-22',
    title: 'Our 100% Accuracy Guarantee: Mobiles & Emails | VitalHawks',
    description:
      "What 'verified' means for direct mobiles and work emails, how our 100% accuracy guarantee replaces every wrong number free, and a 5-step test for any list.",
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/b2b-mobile-number-list',
    lastmod: '2026-12-22',
    title: 'Buy a B2B Mobile Number List, from ₹24 a Lead | VitalHawks',
    description:
      "Buy a B2B list built around decision-makers' direct mobile numbers, human-verified, with work emails. From ₹24 a lead, wrong mobiles replaced free. 10 free.",
    priority: '0.9',
    changefreq: 'monthly',
  },
  // --- competitor comparison pages -----------------------------------------
  {
    path: '/apollo-alternative',
    lastmod: '2026-12-22',
    title: 'Apollo.io Alternative: Direct Mobiles at $0.40 | VitalHawks',
    description:
      'Apollo limits mobile reveals and leaves cleanup to you. VitalHawks delivers human-verified mobiles and work emails at $0.40 a lead, 100% accuracy guarantee.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/lusha-alternative',
    lastmod: '2026-12-22',
    title: 'Lusha Alternative: Direct Mobiles at $0.40 | VitalHawks',
    description:
      'A done-for-you Lusha alternative — verified direct mobile numbers and work emails of decision-makers, no seat fees, up to 2,000 fresh contacts a day.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/zoominfo-alternative',
    lastmod: '2026-12-22',
    title: 'ZoomInfo Alternative: Direct Mobiles at $0.40 | VitalHawks',
    description:
      'ZoomInfo offers yearly packages paid in credits. VitalHawks delivers human-verified mobiles and emails at $0.40 a lead, no contract, 100% accuracy guarantee.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/rocketreach-alternative',
    lastmod: '2026-12-22',
    title: 'RocketReach Alternative: Mobiles at $0.40 | VitalHawks',
    description:
      'A RocketReach alternative for B2B sales teams — human-verified direct mobiles and work emails, 100% accuracy guarantee, delivered as a ready-to-use list.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/signalhire-alternative',
    lastmod: '2026-12-22',
    title: 'SignalHire Alternative: Direct Mobiles at $0.40 | VitalHawks',
    description:
      'A done-for-you SignalHire alternative — verified decision-maker mobile numbers and work emails, 100% accuracy guarantee, up to 2,000 a day, no credit system.',
    priority: '0.9',
    changefreq: 'monthly',
  },

  // --- competitor comparison pages (batch 2) -------------------------------
  {
    path: '/cognism-alternative',
    lastmod: '2026-12-22',
    title: 'Cognism Alternative: Direct Mobiles at $0.40 | VitalHawks',
    description:
      'A done-for-you Cognism alternative for B2B sales teams — human-verified direct mobiles and work emails, 100% accuracy guarantee, up to 2,000 a day. No seats.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/seamless-ai-alternative',
    lastmod: '2026-12-22',
    title: 'Seamless.AI Alternative: Mobiles at $0.40 | VitalHawks',
    description:
      'A done-for-you Seamless.AI alternative for B2B sales teams — human-verified direct mobiles and work emails, no credits to burn, 100% accuracy guarantee.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/uplead-alternative',
    lastmod: '2026-12-22',
    title: 'UpLead Alternative: Direct Mobiles at $0.40 | VitalHawks',
    description:
      'A done-for-you UpLead alternative for B2B sales teams — human-verified direct mobiles and work emails delivered as a finished list, 100% accuracy guarantee.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/kaspr-alternative',
    lastmod: '2026-12-22',
    title: 'Kaspr Alternative: Direct Mobiles at $0.40 | VitalHawks',
    description:
      'A done-for-you Kaspr alternative for B2B sales teams — a full human-verified list of decision-maker mobiles and emails, no per-profile LinkedIn reveals or credits.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/ampliz-alternative',
    lastmod: '2026-12-22',
    title: 'Ampliz Alternative: Direct Mobiles at $0.40 | VitalHawks',
    description:
      'A done-for-you Ampliz alternative for B2B sales teams — human-verified direct mobiles and work emails built to your brief, 100% accuracy guarantee, no platform.',
    priority: '0.9',
    changefreq: 'monthly',
  },

  // --- industry pages (batch 2) --------------------------------------------
  {
    path: '/saas-companies-database',
    lastmod: '2026-12-22',
    title: 'SaaS Company Database, Direct Mobiles | VitalHawks',
    description:
      'Direct mobiles of SaaS founders, sales and marketing leaders in India, the US, UK and UAE, human-verified with work emails. Wrong mobiles replaced free. From ₹24.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/cybersecurity-companies-database',
    lastmod: '2026-12-22',
    title: 'Cybersecurity Company Database, Mobiles | VitalHawks',
    description:
      'Verified direct mobiles and work emails of CISOs, security heads and decision-makers at security vendors and enterprises. 100% accuracy guarantee, 2,000 a day.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/logistics-database',
    lastmod: '2026-12-22',
    title: 'Logistics Database, Direct Mobiles from ₹24 | VitalHawks',
    description:
      'Direct mobiles of operations, supply chain and warehouse heads at Indian, US, UK and UAE logistics, 3PL and freight firms, human-verified with work emails. From ₹24.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/ecommerce-database',
    lastmod: '2026-12-22',
    title: 'Ecommerce & D2C Brands Database, Mobiles | VitalHawks',
    description:
      'Direct mobiles of founders and heads of ecommerce and growth at Indian, US, UK and UAE online and D2C brands, human-verified with work emails. From ₹24 a lead, 10 free.',
    priority: '0.9',
    changefreq: 'monthly',
  },

  // --- competitor comparison pages (batch 3) -------------------------------
  {
    path: '/clearbit-alternative',
    lastmod: '2026-12-22',
    title: 'Clearbit Alternative: Direct Mobiles at $0.40 | VitalHawks',
    description:
      'A done-for-you Clearbit alternative — human-verified direct mobiles and work emails of net-new decision-makers, not just enrichment. 100% accuracy guarantee.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/hunter-alternative',
    lastmod: '2026-12-22',
    title: 'Hunter.io Alternative: Direct Mobiles at $0.40 | VitalHawks',
    description:
      'A done-for-you Hunter.io alternative — human-verified work emails and direct mobiles of the right decision-makers, not email guesses. 100% accuracy guarantee.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/snov-io-alternative',
    lastmod: '2026-12-22',
    title: 'Snov.io Alternative: Direct Mobiles at $0.40 | VitalHawks',
    description:
      'A done-for-you Snov.io alternative — human-verified direct mobiles and work emails as a finished list, no credits to manage. 100% accuracy guarantee.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/adapt-io-alternative',
    lastmod: '2026-12-22',
    title: 'Adapt.io Alternative: Direct Mobiles at $0.40 | VitalHawks',
    description:
      'A done-for-you Adapt.io alternative — human-verified direct mobiles and work emails as a finished list, no credits or extensions to run. 100% accuracy guarantee.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/clay-alternative',
    lastmod: '2026-12-22',
    title: 'Clay Alternative: Direct Mobiles at $0.40 | VitalHawks',
    description:
      'Used Clay just to build a prospect list? VitalHawks builds it around human-verified direct mobiles and work emails. Wrong mobiles replaced free. $0.40 a lead.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/b2b-database-provider-india',
    lastmod: '2026-12-22',
    title: 'B2B Database Provider in India, from ₹24 a Lead | VitalHawks',
    description:
      'B2B database provider in India. Direct mobile numbers and work emails of decision-makers, built for your brief and checked by a person. 10 leads free.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/company-database-india',
    lastmod: '2026-12-22',
    title: 'Company Database India with Decision-Makers | VitalHawks',
    description:
      'Indian companies by industry, size and city, with the decision-maker at each one. Direct mobile and work email included. ₹29 a lead, 10 free to test.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/cxo-database-india',
    lastmod: '2026-12-22',
    title: 'CXO Database India: CEO, CFO & CTO Mobiles | VitalHawks',
    description:
      'CXO database for India: CEOs, MDs, founders, CFOs, CTOs, CMOs and CHROs with direct mobiles and work emails, checked by a person. Call 10 free first.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/b2b-calling-data',
    lastmod: '2026-12-22',
    title: 'B2B Calling Data with Direct Mobiles, India | VitalHawks',
    description:
      'B2B calling data for sales teams: decision-makers with direct mobile numbers, from ₹24 each. Checked against the DND list. Wrong numbers replaced free.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/business-email-list',
    lastmod: '2026-12-22',
    title: 'Business Email List with Mobile Numbers | VitalHawks',
    description:
      'Business email list of named decision-makers, not info@ addresses. Work email checked by a person, with a direct mobile beside each. Try 10 leads free.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/database-provider-bangalore',
    lastmod: '2026-12-22',
    title: 'Database Provider in Bangalore, B2B Contacts | VitalHawks',
    description:
      'B2B database provider for Bangalore. Founders, CTOs, HR and plant heads from Whitefield to Peenya, with direct mobiles and work emails. 10 leads free.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/database-provider-delhi-ncr',
    lastmod: '2026-12-22',
    title: 'Database Provider in Delhi, Gurgaon & Noida | VitalHawks',
    description:
      'B2B database provider based in Gurugram. Decision-makers across Delhi, Gurgaon, Noida and Faridabad, with direct mobiles and work emails. 10 leads free.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/database-provider-mumbai',
    lastmod: '2026-12-22',
    title: 'Database Provider in Mumbai & Navi Mumbai | VitalHawks',
    description:
      'B2B database provider for Mumbai, Thane and Navi Mumbai. CFOs, CMOs, owners and plant heads with direct mobiles and work emails. 10 leads free.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/dun-and-bradstreet-alternative',
    lastmod: '2026-12-22',
    title: 'Dun & Bradstreet (D&B Hoovers) Alternative | VitalHawks',
    description:
      'D&B Hoovers or VitalHawks? See what each does well, what each costs and which fits a team that needs decision-makers\' direct mobile numbers in India.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/denave-alternative',
    lastmod: '2026-12-22',
    title: 'Denave Alternative for B2B Contact Data | VitalHawks',
    description:
      'Denave or VitalHawks? A fair comparison of services, stated accuracy and pricing for teams that want direct mobile numbers and a price they can see.',
    priority: '0.9',
    changefreq: 'monthly',
  },
]
