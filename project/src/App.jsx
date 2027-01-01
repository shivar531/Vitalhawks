import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';

import Navbar from './Component/navbar.jsx';
import Footer from './Component/Footer.jsx';
import PageLoader from './Component/Pageloader.jsx';
import ScrollToTop from './utils/ScrollToTop.jsx';

const Home = lazy(() => import('./Component/Home'));
const Industries = lazy(() => import('./Component/Industries.jsx'));
const Contact = lazy(() => import('./Component/Contact.jsx'));
const Pricing = lazy(() => import('./Component/Pricing.jsx'));
const Plan = lazy(() => import('./Component/Plan.jsx'));
const Popupform = lazy(() => import('./Component/Popupform.jsx'));
const SampleList = lazy(() => import('./Component/SampleList.jsx'));
const Privacy = lazy(() => import('./Component/Privacy.jsx'));
const About = lazy(() => import('./Component/About.jsx'));
const Testimonials = lazy(() => import('./Component/Testimonials.jsx'));
const FinancialServices = lazy(() => import('./Component/FinancialServices.jsx'));
const BusinessInsurance = lazy(() => import('./Component/BusinessInsurance.jsx'));
const BusinessInsuranceLeads = lazy(() => import('./Component/BusinessInsuranceLeads.jsx'));
const Manufacturing = lazy(() => import('./Component/Manufacturing.jsx'));
const Pharmaceutical = lazy(() => import('./Component/Pharmaceutical.jsx'));
const Healthcare = lazy(() => import('./Component/Healthcare.jsx'));
const ITCompanies = lazy(() => import('./Component/ITCompanies.jsx'));
const RealEstate = lazy(() => import('./Component/RealEstate.jsx'));
const SaaSDatabase = lazy(() => import('./Component/SaaSDatabase.jsx'));
const CybersecurityDatabase = lazy(() => import('./Component/CybersecurityDatabase.jsx'));
const LogisticsDatabase = lazy(() => import('./Component/LogisticsDatabase.jsx'));
const EcommerceDatabase = lazy(() => import('./Component/EcommerceDatabase.jsx'));
const CFODatabase = lazy(() => import('./Component/CFODatabase.jsx'));
const CIODatabase = lazy(() => import('./Component/CIODatabase.jsx'));
const CEODatabase = lazy(() => import('./Component/CEODatabase.jsx'));
const HRDatabase = lazy(() => import('./Component/HRDatabase.jsx'));
const ProcurementDatabase = lazy(() => import('./Component/ProcurementDatabase.jsx'));
const CMODatabase = lazy(() => import('./Component/CMODatabase.jsx'));
const SalesHeadDatabase = lazy(() => import('./Component/SalesHeadDatabase.jsx'));
const COODatabase = lazy(() => import('./Component/COODatabase.jsx'));
const CreativeServices = lazy(() => import('./Component/CreativeServices.jsx'));
const LeadGeneration = lazy(() => import('./Component/LeadGeneration.jsx'));
const DoneForYouLists = lazy(() => import('./Component/DoneForYouLists.jsx'));
const BuyB2BLeadList = lazy(() => import('./Component/BuyB2BLeadList.jsx'));
const B2BDataUAE = lazy(() => import('./Component/B2BDataUAE.jsx'));
const B2BDataUK = lazy(() => import('./Component/B2BDataUK.jsx'));
const B2BLeadListPricing = lazy(() => import('./Component/B2BLeadListPricing.jsx'));
const CustomListVsDatabase = lazy(() => import('./Component/CustomListVsDatabase.jsx'));
const IsBuyingLeadListWorthIt = lazy(() => import('./Component/IsBuyingLeadListWorthIt.jsx'));
const SalesNavigatorEmailList = lazy(() => import('./Component/SalesNavigatorEmailList.jsx'));
const VerifiedEmailAccuracy = lazy(() => import('./Component/VerifiedEmailAccuracy.jsx'));
const B2BMobileNumberList = lazy(() => import('./Component/B2BMobileNumberList.jsx'));
const ApolloAlternative = lazy(() => import('./Component/ApolloAlternative.jsx'));
const LushaAlternative = lazy(() => import('./Component/LushaAlternative.jsx'));
const ZoomInfoAlternative = lazy(() => import('./Component/ZoomInfoAlternative.jsx'));
const RocketReachAlternative = lazy(() => import('./Component/RocketReachAlternative.jsx'));
const SignalHireAlternative = lazy(() => import('./Component/SignalHireAlternative.jsx'));
const CognismAlternative = lazy(() => import('./Component/CognismAlternative.jsx'));
const SeamlessAlternative = lazy(() => import('./Component/SeamlessAlternative.jsx'));
const UpLeadAlternative = lazy(() => import('./Component/UpLeadAlternative.jsx'));
const KasprAlternative = lazy(() => import('./Component/KasprAlternative.jsx'));
const AmplizAlternative = lazy(() => import('./Component/AmplizAlternative.jsx'));
const ClearbitAlternative = lazy(() => import('./Component/ClearbitAlternative.jsx'));
const HunterAlternative = lazy(() => import('./Component/HunterAlternative.jsx'));
const SnovAlternative = lazy(() => import('./Component/SnovAlternative.jsx'));
const AdaptAlternative = lazy(() => import('./Component/AdaptAlternative.jsx'));
const ClayAlternative = lazy(() => import('./Component/ClayAlternative.jsx'));
const DirectDialVsMobile = lazy(() => import('./Component/DirectDialVsMobile.jsx'));
const HowToBuildProspectList = lazy(() => import('./Component/HowToBuildProspectList.jsx'));
const ContactListsByRole = lazy(() => import('./Component/ContactListsByRole.jsx'));
const WaterfallVsHandVerified = lazy(() => import('./Component/WaterfallVsHandVerified.jsx'));
const LeadListsForAgencies = lazy(() => import('./Component/LeadListsForAgencies.jsx'));
const MobileNumberProvidersCompared = lazy(() => import('./Component/MobileNumberProvidersCompared.jsx'));
const B2BDataSaudiArabia = lazy(() => import('./Component/B2BDataSaudiArabia.jsx'));
const ColdCallingMobileRules = lazy(() => import('./Component/ColdCallingMobileRules.jsx'));
const DatabaseProviderIndia = lazy(() => import('./guides/DatabaseProviderIndia.jsx'));
const CompanyDatabaseIndia = lazy(() => import('./guides/CompanyDatabaseIndia.jsx'));
const CXODatabaseIndia = lazy(() => import('./guides/CXODatabaseIndia.jsx'));
const CallingData = lazy(() => import('./guides/CallingData.jsx'));
const BusinessEmailList = lazy(() => import('./guides/BusinessEmailList.jsx'));
const DatabaseProviderBangalore = lazy(() => import('./guides/CityPages.jsx').then((m) => ({ default: m.DatabaseProviderBangalore })));
const DatabaseProviderDelhiNCR = lazy(() => import('./guides/CityPages.jsx').then((m) => ({ default: m.DatabaseProviderDelhiNCR })));
const DatabaseProviderMumbai = lazy(() => import('./guides/CityPages.jsx').then((m) => ({ default: m.DatabaseProviderMumbai })));
const DnbAlternative = lazy(() => import('./guides/DnbAlternative.jsx'));
const DenaveAlternative = lazy(() => import('./guides/DenaveAlternative.jsx'));
const NotFound = lazy(() => import('./Component/NotFound.jsx'));

// Everything inside the router. Used by the browser (App below) and by the
// build-time prerender (src/entry-server.jsx), which wraps it in a StaticRouter.
export function AppShell() {
  return (
    <>
      <ScrollToTop />
      <div>
        <Navbar />
        <Suspense fallback={<div className="min-h-screen"><PageLoader /></div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Industries" element={<Industries />} />
            <Route path="/Contact" element={<Contact />} />
            <Route path="/Client" element={<Navigate to="/testimonials" replace />} />
            <Route path="/Pricing" element={<Pricing />} />
            <Route path="/creative-services" element={<CreativeServices />} />
            <Route path="/lead-generation" element={<LeadGeneration />} />
            <Route path="/Plan" element={<Plan />} />
            <Route path="/Popupform" element={<Popupform />} />
            <Route path="/SampleList" element={<SampleList />} />
            <Route path="/Privacy" element={<Privacy />} />
            <Route path="/about" element={<About />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/financial-services" element={<FinancialServices />} />
            <Route path="/insurance-contact-data" element={<BusinessInsurance />} />
            <Route path="/business-insurance-leads" element={<BusinessInsuranceLeads />} />
            <Route path="/manufacturing-database" element={<Manufacturing />} />
            <Route path="/pharmaceutical-database" element={<Pharmaceutical />} />
            <Route path="/healthcare-database" element={<Healthcare />} />
            <Route path="/it-company-database" element={<ITCompanies />} />
            <Route path="/real-estate-database" element={<RealEstate />} />
            <Route path="/saas-companies-database" element={<SaaSDatabase />} />
            <Route path="/cybersecurity-companies-database" element={<CybersecurityDatabase />} />
            <Route path="/logistics-database" element={<LogisticsDatabase />} />
            <Route path="/ecommerce-database" element={<EcommerceDatabase />} />
            <Route path="/cfo-database" element={<CFODatabase />} />
            <Route path="/cio-database" element={<CIODatabase />} />
            <Route path="/ceo-database" element={<CEODatabase />} />
            <Route path="/hr-director-database" element={<HRDatabase />} />
            <Route path="/procurement-head-database" element={<ProcurementDatabase />} />
            <Route path="/cmo-database" element={<CMODatabase />} />
            <Route path="/sales-head-database" element={<SalesHeadDatabase />} />
            <Route path="/coo-database" element={<COODatabase />} />
            <Route path="/done-for-you-lead-lists" element={<DoneForYouLists />} />
            <Route path="/buy-b2b-lead-list" element={<BuyB2BLeadList />} />
            <Route path="/b2b-data-uae" element={<B2BDataUAE />} />
            <Route path="/b2b-data-uk" element={<B2BDataUK />} />
            <Route path="/b2b-lead-list-pricing" element={<B2BLeadListPricing />} />
            <Route path="/custom-lead-list-vs-database" element={<CustomListVsDatabase />} />
            <Route path="/is-buying-a-lead-list-worth-it" element={<IsBuyingLeadListWorthIt />} />
            <Route path="/sales-navigator-email-list" element={<SalesNavigatorEmailList />} />
            <Route path="/verified-email-accuracy" element={<VerifiedEmailAccuracy />} />
            <Route path="/b2b-mobile-number-list" element={<B2BMobileNumberList />} />
            <Route path="/apollo-alternative" element={<ApolloAlternative />} />
            <Route path="/lusha-alternative" element={<LushaAlternative />} />
            <Route path="/zoominfo-alternative" element={<ZoomInfoAlternative />} />
            <Route path="/rocketreach-alternative" element={<RocketReachAlternative />} />
            <Route path="/signalhire-alternative" element={<SignalHireAlternative />} />
            <Route path="/cognism-alternative" element={<CognismAlternative />} />
            <Route path="/seamless-ai-alternative" element={<SeamlessAlternative />} />
            <Route path="/uplead-alternative" element={<UpLeadAlternative />} />
            <Route path="/kaspr-alternative" element={<KasprAlternative />} />
            <Route path="/ampliz-alternative" element={<AmplizAlternative />} />
            <Route path="/clearbit-alternative" element={<ClearbitAlternative />} />
            <Route path="/hunter-alternative" element={<HunterAlternative />} />
            <Route path="/snov-io-alternative" element={<SnovAlternative />} />
            <Route path="/adapt-io-alternative" element={<AdaptAlternative />} />
            <Route path="/clay-alternative" element={<ClayAlternative />} />
            <Route path="/direct-dial-vs-mobile" element={<DirectDialVsMobile />} />
            <Route path="/how-to-build-a-prospect-list" element={<HowToBuildProspectList />} />
            <Route path="/b2b-contact-lists-by-role" element={<ContactListsByRole />} />
            <Route path="/waterfall-enrichment-vs-hand-verified" element={<WaterfallVsHandVerified />} />
            <Route path="/lead-lists-for-agencies" element={<LeadListsForAgencies />} />
            <Route path="/mobile-number-providers-compared" element={<MobileNumberProvidersCompared />} />
            <Route path="/b2b-data-saudi-arabia" element={<B2BDataSaudiArabia />} />
            <Route path="/b2b-cold-calling-mobile-rules" element={<ColdCallingMobileRules />} />
            <Route path="/b2b-database-provider-india" element={<DatabaseProviderIndia />} />
            <Route path="/company-database-india" element={<CompanyDatabaseIndia />} />
            <Route path="/cxo-database-india" element={<CXODatabaseIndia />} />
            <Route path="/b2b-calling-data" element={<CallingData />} />
            <Route path="/business-email-list" element={<BusinessEmailList />} />
            <Route path="/database-provider-bangalore" element={<DatabaseProviderBangalore />} />
            <Route path="/database-provider-delhi-ncr" element={<DatabaseProviderDelhiNCR />} />
            <Route path="/database-provider-mumbai" element={<DatabaseProviderMumbai />} />
            <Route path="/dun-and-bradstreet-alternative" element={<DnbAlternative />} />
            <Route path="/denave-alternative" element={<DenaveAlternative />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <Footer />
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

export default App;
