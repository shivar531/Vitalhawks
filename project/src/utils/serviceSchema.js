// Service + Offer JSON-LD shared by the pricing pages (/Pricing,
// /buy-b2b-lead-list, /b2b-lead-list-pricing). Rendered inline in each
// component (not in useEffect) so it is in the prerendered HTML and
// Google / AI answers can read the price as structured data.
// Facts only from the confirmed offer: $1.25 per verified lead on the
// 3,000-lead Starter plan, and 10 free verified leads as a sample.
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Custom B2B prospect list with direct mobile numbers",
  serviceType: "B2B prospect data / lead list building",
  description:
    "Custom B2B prospect lists built to your target roles, industry and country: hand-verified direct mobile numbers of decision-makers with verified work emails, 95% accurate at delivery.",
  url: "https://vitalhawks.com/Pricing",
  provider: {
    "@type": "Organization",
    name: "VitalHawks",
    url: "https://vitalhawks.com",
  },
  areaServed: [
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "Saudi Arabia" },
  ],
  offers: [
    {
      "@type": "Offer",
      name: "Starter plan - 3,000 verified leads",
      price: "1.25",
      priceCurrency: "USD",
      url: "https://vitalhawks.com/Pricing#plans",
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "1.25",
        priceCurrency: "USD",
        unitText: "lead",
      },
      eligibleQuantity: {
        "@type": "QuantitativeValue",
        value: 3000,
        unitText: "leads",
      },
    },
    {
      "@type": "Offer",
      name: "Free sample - 10 verified leads",
      price: "0",
      priceCurrency: "USD",
      url: "https://vitalhawks.com/SampleList",
      availability: "https://schema.org/InStock",
      eligibleQuantity: {
        "@type": "QuantitativeValue",
        value: 10,
        unitText: "leads",
      },
    },
  ],
};

export default serviceSchema;
