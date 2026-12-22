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
    lastmod: '2026-12-12',
    title: 'Direct Mobile Numbers of B2B Decision-Makers | VitalHawks',
    description:
      'Direct mobile numbers of B2B decision-makers, hand-verified with work emails. 95% accuracy at delivery, wrong mobiles replaced free, US mobiles DNC-checked. Try 10 free leads.',
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/Pricing',
    lastmod: '2026-12-12',
    title: 'Pricing: $1.25 per Lead with a Direct Mobile | VitalHawks',
    description:
      '$1.25 per lead on the 3,000-lead plan, built around a hand-verified direct mobile number plus work email. Wrong mobiles replaced free, US mobiles DNC-checked. Try 10 free leads.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/lead-generation',
    lastmod: '2026-12-12',
    title: 'B2B Lead Generation & Appointment Setting | VitalHawks',
    description:
      'B2B appointment setting for US, UK and UAE teams: we book meetings with buyers who have a real need and join each call to introduce them.',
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
    lastmod: '2026-12-12',
    title: 'Get 10 Free B2B Leads with Direct Mobiles | VitalHawks',
    description:
      'Tell us who you sell to and get 10 decision-makers with hand-verified direct mobile numbers and work emails, free. US mobiles DNC-checked. Full lists $1.25 per lead.',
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
    lastmod: '2026-12-12',
    title: 'Contact VitalHawks | Verified B2B Contact Data',
    description:
      'Tell us your target roles, industry and geography, and get a verified contact list back within 48 hours. Email info@vitalhawks.com or message us on WhatsApp.',
    priority: '0.7',
    changefreq: 'yearly',
  },
  {
    path: '/about',
    lastmod: '2026-12-12',
    title: 'About VitalHawks | Founded by Shiva Rathi, Gurugram',
    description:
      'Why Shiva Rathi started VitalHawks in Gurugram: hand-verified direct mobile numbers and work emails of decision-makers for sales teams in the US, UK and UAE.',
    priority: '0.6',
    changefreq: 'monthly',
  },

  // --- trust ---------------------------------------------------------------
  {
    path: '/testimonials',
    lastmod: '2026-12-12',
    title: 'Clients & Testimonials | VitalHawks',
    description:
      'The B2B teams that use VitalHawks and what they say about the data: hand-verified direct mobiles and work emails, built to their exact target.',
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
    lastmod: '2026-12-12',
    title: 'Financial Services Contacts, Direct Mobiles | VitalHawks',
    description:
      'Direct mobile numbers of CFOs, founders and finance leaders at lenders, fintechs and insurers in the US, UK and UAE, hand-verified with work emails. $1.25 a lead, 10 free.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/insurance-contact-data',
    lastmod: '2026-12-12',
    title: 'Insurance Contact Data, Direct Mobiles | VitalHawks',
    description:
      'Verified contact data for insurers, brokers and insurtech decision-makers. Direct mobile numbers and work emails at 95% accuracy, delivered in 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/manufacturing-database',
    lastmod: '2026-12-12',
    title: 'Manufacturing Database, Direct Mobiles $1.25 | VitalHawks',
    description:
      'Direct mobile numbers of plant, operations and quality heads at US, UK and UAE manufacturers, hand-verified with work emails. 10 free leads, then $1.25 a lead.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/pharmaceutical-database',
    lastmod: '2026-12-12',
    title: 'Pharma Database, Direct Mobiles $1.25 | VitalHawks',
    description:
      'Direct mobile numbers of R&D, QA/QC, regulatory and plant heads at US, UK and UAE pharma companies, hand-verified with work emails. 10 free leads, then $1.25 a lead.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/healthcare-database',
    lastmod: '2026-12-12',
    title: 'Healthcare Contacts, Direct Mobiles $1.25 | VitalHawks',
    description:
      'Direct mobile numbers of hospital directors, healthcare CIOs and procurement heads in the US, UK and UAE, hand-verified with work emails. $1.25 a lead, 10 free leads.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/it-company-database',
    lastmod: '2026-12-12',
    title: 'IT Services Company Database, Mobiles | VitalHawks',
    description:
      'Direct mobile numbers and verified work emails of decision-makers at IT services firms, MSPs and system integrators in the US, UK and UAE. Hand-verified, $1.25 per lead. Get 10 free leads.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/real-estate-database',
    lastmod: '2026-12-12',
    title: 'Real Estate Database, Direct Mobiles | VitalHawks',
    description:
      'Verified contacts of developers, builders and real estate decision-makers. Direct mobile numbers and work emails at 95% accuracy, 48-hour turnaround.',
    priority: '0.9',
    changefreq: 'monthly',
  },

  // --- service / value pages -----------------------------------------------
  {
    path: '/done-for-you-lead-lists',
    lastmod: '2026-12-12',
    title: 'Done-for-You B2B Lead Lists at $1.25 | VitalHawks',
    description:
      'Done-for-you B2B lead lists built around verified direct mobile numbers of decision-makers, with work emails. Wrong mobiles replaced free, US mobiles DNC-checked. $1.25 a lead.',
    priority: '0.9',
    changefreq: 'monthly',
  },

  // --- role / seniority pages ----------------------------------------------
  {
    path: '/cfo-database',
    lastmod: '2026-12-12',
    title: 'CFO Database, Direct Mobiles of CFOs | VitalHawks',
    description:
      'Verified CFO and finance head contacts — direct mobile numbers and work emails at 95% accuracy. $1.25 per lead, with 10 free leads to test first.',
    priority: '1.0',
    changefreq: 'monthly',
  },
  {
    path: '/ceo-database',
    lastmod: '2026-12-12',
    title: 'CEO Database, Direct Mobiles of CEOs | VitalHawks',
    description:
      'Direct mobile numbers of CEOs and founders in the US, UK and UAE, hand-verified with work emails. Wrong mobiles replaced free, US mobiles DNC-checked. $1.25 a lead.',
    priority: '1.0',
    changefreq: 'monthly',
  },
  {
    path: '/cio-database',
    lastmod: '2026-12-12',
    title: 'CIO Database, Direct Mobiles of CIOs | VitalHawks',
    description:
      'Verified CIO, CTO and technology head contacts — direct mobile numbers and work emails. Over 22,000 CTO contacts delivered in the last 12 months.',
    priority: '1.0',
    changefreq: 'monthly',
  },
  {
    path: '/hr-director-database',
    lastmod: '2026-12-12',
    title: 'HR Director Database, Direct Mobiles | VitalHawks',
    description:
      'Verified HR director and people leader contacts. Direct mobile numbers and work emails at 95% accuracy, delivered within 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/procurement-head-database',
    lastmod: '2026-12-12',
    title: 'Procurement Head Database, Mobiles | VitalHawks',
    description:
      'Verified procurement head and purchase decision-maker contacts across enterprises. Direct mobiles and work emails, 95% accuracy, 48-hour delivery.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/cmo-database',
    lastmod: '2026-12-12',
    title: 'CMO Database, Direct Mobiles of CMOs | VitalHawks',
    description:
      'Verified CMO and marketing head contacts — direct mobile numbers and work emails at 95% accuracy, delivered within 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/sales-head-database',
    lastmod: '2026-12-12',
    title: 'Sales Head Database, VP Sales & CRO Mobiles | VitalHawks',
    description:
      'Direct mobile numbers of sales heads, VPs of Sales and CROs in the US, UK and UAE, hand-verified with work emails. US mobiles DNC-checked. $1.25 a lead, 10 free.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/coo-database',
    lastmod: '2026-12-12',
    title: 'COO Database, Direct Mobiles of COOs | VitalHawks',
    description:
      'Verified COO and operations head contacts — direct mobile numbers and work emails at 95% accuracy, delivered within 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },

  // --- answer pages (buyer questions) --------------------------------------
  {
    path: '/buy-b2b-lead-list',
    lastmod: '2026-12-12',
    title: "Buy a Custom B2B Lead List, Mobiles $1.25 | VitalHawks",
    description:
      "Buy a B2B lead list built around hand-verified direct mobile numbers of decision-makers, with work emails. Wrong mobiles replaced free, US mobiles DNC-checked. 10 free leads.",
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/b2b-data-uae',
    lastmod: '2026-12-12',
    title: "Dubai & Abu Dhabi B2B Lead Lists, Direct Mobiles | VitalHawks",
    description:
      "B2B lists for Dubai, Abu Dhabi and the wider UAE, built around hand-verified direct mobile numbers of decision-makers, with work emails. $1.25 a lead, 10 free leads.",
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/b2b-data-saudi-arabia',
    lastmod: '2026-12-12',
    title: "Saudi Arabia B2B Lead Lists, Direct Mobiles | VitalHawks",
    description:
      "Custom B2B lists for Riyadh, Jeddah and the rest of Saudi Arabia, built around hand-verified direct mobile numbers of decision-makers, with work emails. $1.25 a lead, 10 free.",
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
    lastmod: '2026-12-12',
    title: "UK B2B Lead Lists, TPS/CTPS-Checked Mobiles | VitalHawks",
    description:
      "Custom UK B2B lists built around hand-verified direct mobile numbers of decision-makers, checked against TPS and CTPS, with work emails. $1.25 a lead, 10 free leads.",
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/b2b-lead-list-pricing',
    lastmod: '2026-12-12',
    title: "B2B Lead List Pricing: Cost per Mobile | VitalHawks",
    description:
      "How much does a B2B lead list cost? Seat, credit, bulk and custom pricing compared. VitalHawks: $1.25 per lead with a hand-verified direct mobile and work email. 10 free.",
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/mobile-number-providers-compared',
    lastmod: '2026-12-12',
    title: "Mobile Number Data Providers Compared | VitalHawks",
    description:
      "Where to buy direct mobile numbers: how Apollo, Cognism, Lusha, Kaspr, UpLead and RocketReach charge for phones vs a hand-verified list at $1.25 a lead.",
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
    lastmod: '2026-12-12',
    title: "B2B Contact Lists by Job Title, with Mobiles | VitalHawks",
    description:
      "Contact lists of CEOs, CFOs, CIOs, CMOs, COOs, HR, procurement and sales heads, each with a direct mobile and work email. $1.25 a lead, 10 free to test.",
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/waterfall-enrichment-vs-hand-verified',
    lastmod: '2026-12-12',
    title: "Waterfall Enrichment vs Hand-Verified Data | VitalHawks",
    description:
      "Waterfall enrichment fills in more rows; hand verification checks each mobile and email is right. How they differ and how to test both before you buy.",
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/lead-lists-for-agencies',
    lastmod: '2026-12-12',
    title: "White-Label Lead Lists for Agencies, Built per Client | VitalHawks",
    description:
      "A separate list for each client, with direct mobiles and verified work emails, white-label on request. $1.25 per lead, no seats, 10 free leads to test.",
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/custom-lead-list-vs-database',
    lastmod: '2026-12-12',
    title: "Custom Lead List vs B2B Database: Which Fits? | VitalHawks",
    description:
      "Database subscription or a custom list built around verified direct mobile numbers? Pricing, seats, who checks the numbers and what you own. Custom lists at $1.25 a lead.",
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/sales-navigator-email-list',
    lastmod: '2026-12-12',
    title: "Sales Navigator Leads with Direct Mobiles | VitalHawks",
    description:
      "Sales Navigator shows no mobile numbers or work emails and has no export. Send us the same filters and get hand-verified direct mobiles and emails at $1.25 a lead. 10 free.",
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/verified-email-accuracy',
    lastmod: '2026-12-12',
    title: "What 95% Accuracy Means for Mobiles & Emails | VitalHawks",
    description:
      "What 'verified' and '95% accuracy' mean for direct mobile numbers and work emails, why contacts go stale, what bounce rate to expect, and a 5-step test for any list.",
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/b2b-mobile-number-list',
    lastmod: '2026-12-12',
    title: "Buy a B2B Mobile Number List, $1.25 a Lead | VitalHawks",
    description:
      "Buy a B2B list built around decision-makers' direct mobile numbers, checked by hand, with work emails. $1.25 a lead, wrong mobiles replaced free, US mobiles DNC-checked. 10 free leads.",
    priority: '0.9',
    changefreq: 'monthly',
  },
  // --- competitor comparison pages -----------------------------------------
  {
    path: '/apollo-alternative',
    lastmod: '2026-12-12',
    title: 'Apollo.io Alternative: Direct Mobiles at $1.25 | VitalHawks',
    description:
      'Apollo limits mobile reveals and leaves the cleanup to you. VitalHawks delivers hand-verified direct mobiles and work emails at 95% accuracy, in 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/lusha-alternative',
    lastmod: '2026-12-12',
    title: 'Lusha Alternative: Direct Mobiles at $1.25 | VitalHawks',
    description:
      'A done-for-you Lusha alternative — verified direct mobile numbers and work emails of decision-makers, no seat fees, delivered within 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/zoominfo-alternative',
    lastmod: '2026-12-12',
    title: 'ZoomInfo Alternative: Direct Mobiles at $1.25 | VitalHawks',
    description:
      'ZoomInfo starts around $15,000 a year on an annual contract. VitalHawks delivers verified decision-maker contacts at $1.25 per lead, no contract, 95% accuracy.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/rocketreach-alternative',
    lastmod: '2026-12-12',
    title: 'RocketReach Alternative: Mobiles at $1.25 | VitalHawks',
    description:
      'A RocketReach alternative for B2B sales teams — human-verified direct mobiles and work emails, 95% accuracy, delivered as a ready-to-use list in 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/signalhire-alternative',
    lastmod: '2026-12-12',
    title: 'SignalHire Alternative: Direct Mobiles at $1.25 | VitalHawks',
    description:
      'A done-for-you SignalHire alternative — verified decision-maker mobile numbers and work emails at 95% accuracy, delivered in 48 hours with no credit system.',
    priority: '0.9',
    changefreq: 'monthly',
  },

  // --- competitor comparison pages (batch 2) -------------------------------
  {
    path: '/cognism-alternative',
    lastmod: '2026-12-12',
    title: 'Cognism Alternative: Direct Mobiles at $1.25 | VitalHawks',
    description:
      'A done-for-you Cognism alternative for B2B sales teams — hand-verified direct mobiles and work emails at 95% accuracy, delivered within 48 hours. No seats, no credits.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/seamless-ai-alternative',
    lastmod: '2026-12-12',
    title: 'Seamless.AI Alternative: Mobiles at $1.25 | VitalHawks',
    description:
      'A done-for-you Seamless.AI alternative for B2B sales teams — hand-verified direct mobiles and work emails, no credits to burn, delivered within 48 hours at 95% accuracy.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/uplead-alternative',
    lastmod: '2026-12-12',
    title: 'UpLead Alternative: Direct Mobiles at $1.25 | VitalHawks',
    description:
      'A done-for-you UpLead alternative for B2B sales teams — hand-verified direct mobiles and work emails delivered as a finished list at 95% accuracy, within 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/kaspr-alternative',
    lastmod: '2026-12-12',
    title: 'Kaspr Alternative: Direct Mobiles at $1.25 | VitalHawks',
    description:
      'A done-for-you Kaspr alternative for B2B sales teams — a full hand-verified list of decision-maker mobiles and emails, no per-profile LinkedIn reveals or credits.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/ampliz-alternative',
    lastmod: '2026-12-12',
    title: 'Ampliz Alternative: Direct Mobiles at $1.25 | VitalHawks',
    description:
      'A done-for-you Ampliz alternative for B2B sales teams — hand-verified direct mobiles and work emails delivered to your brief at 95% accuracy, no platform to run.',
    priority: '0.9',
    changefreq: 'monthly',
  },

  // --- industry pages (batch 2) --------------------------------------------
  {
    path: '/saas-companies-database',
    lastmod: '2026-12-12',
    title: 'SaaS Company Database, Direct Mobiles | VitalHawks',
    description:
      'Direct mobile numbers of SaaS founders, sales and marketing leaders in the US, UK and UAE, hand-verified with work emails. Wrong mobiles replaced free. $1.25 a lead.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/cybersecurity-companies-database',
    lastmod: '2026-12-12',
    title: 'Cybersecurity Company Database, Mobiles | VitalHawks',
    description:
      'Verified contacts across the cybersecurity space — direct mobiles and work emails of CISOs, security heads and decision-makers at security vendors and enterprises. 95% accuracy, 48-hour delivery.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/logistics-database',
    lastmod: '2026-12-12',
    title: 'Logistics Database, Direct Mobiles $1.25 | VitalHawks',
    description:
      'Direct mobile numbers of operations, supply chain and warehouse heads at US, UK and UAE logistics, 3PL and freight firms, hand-verified with work emails. 10 free leads, then $1.25 a lead.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/ecommerce-database',
    lastmod: '2026-12-12',
    title: 'Ecommerce & D2C Brands Database, Mobiles | VitalHawks',
    description:
      'Direct mobile numbers of founders and heads of ecommerce and growth at US, UK and UAE online and D2C brands, hand-verified with work emails. 10 free leads, then $1.25 a lead.',
    priority: '0.9',
    changefreq: 'monthly',
  },

  // --- competitor comparison pages (batch 3) -------------------------------
  {
    path: '/clearbit-alternative',
    lastmod: '2026-12-12',
    title: 'Clearbit Alternative: Direct Mobiles at $1.25 | VitalHawks',
    description:
      'A done-for-you Clearbit alternative for B2B sales teams — hand-verified direct mobiles and work emails of net-new decision-makers, not just enrichment. 95% accuracy, delivered within 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/hunter-alternative',
    lastmod: '2026-12-12',
    title: 'Hunter.io Alternative: Direct Mobiles at $1.25 | VitalHawks',
    description:
      'A done-for-you Hunter.io alternative for B2B sales teams — hand-verified work emails and direct mobile numbers of the right decision-makers, not just email guesses. 95% accuracy, delivered within 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/snov-io-alternative',
    lastmod: '2026-12-12',
    title: 'Snov.io Alternative: Direct Mobiles at $1.25 | VitalHawks',
    description:
      'A done-for-you Snov.io alternative for B2B sales teams — hand-verified direct mobiles and work emails delivered as a finished list, no credits to manage. 95% accuracy, within 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/adapt-io-alternative',
    lastmod: '2026-12-12',
    title: 'Adapt.io Alternative: Direct Mobiles at $1.25 | VitalHawks',
    description:
      'A done-for-you Adapt.io alternative for B2B sales teams — hand-verified direct mobiles and work emails delivered as a finished list, no credits or extensions to run. 95% accuracy, within 48 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/clay-alternative',
    lastmod: '2026-12-12',
    title: 'Clay Alternative: Direct Mobiles at $1.25 | VitalHawks',
    description:
      'Used Clay only to build a prospect list? VitalHawks builds it for you around hand-verified direct mobile numbers, with work emails. Wrong mobiles replaced free. $1.25 a lead.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/dnb-hoovers-alternative',
    lastmod: '2026-12-22',
    title: 'D&B Hoovers Alternative | Verified Direct Mobiles at $1.25 a Lead',
    description:
      'A done-for-you D&B Hoovers alternative: direct mobile numbers of decision-makers, checked by a person, with work emails. No credits to manage. $1.25 a lead. Test 10 free leads.',
    priority: '0.9',
    changefreq: 'monthly',
  },
]
