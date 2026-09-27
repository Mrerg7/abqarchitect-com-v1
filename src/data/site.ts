export const site = {
  domain: "abqarchitect.com",
  name: "abqarchitect.com",
  url: "https://abqarchitect.com/",
  price: "14997",
  priceDisplay: "$14,997",
  floorDisplay: "$9,500",
  currency: "USD",
  email: "sales@desertrich.com",
  seller: "Desert Rich",
  sellerUrl: "https://desertrich.com/",
  hero: "https://imagedelivery.net/-sPAUAWeA405NiWJ0SNIQA/7df816c6-7e7f-45d8-c9c8-0295ca077c00/public",
  home: "https://imagedelivery.net/-sPAUAWeA405NiWJ0SNIQA/210d9d42-0c8b-4a3a-ddad-70f8ec3e5b00/public",
  detail: "https://imagedelivery.net/-sPAUAWeA405NiWJ0SNIQA/fa67e4b3-c0b5-4d03-1a8c-97281c047600/public",
} as const;

export const homeTitle =
  "abqarchitect.com for Sale | Albuquerque Architect Domain";

export const homeDescription =
  "abqarchitect.com is for sale at $14,997. Exact-match .com for an Albuquerque architect, firm, or developer. Escrow included. Full ownership transfer.";

export const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
  "Acquisition Inquiry - abqarchitect.com",
)}&body=${encodeURIComponent(
  "Hello,\n\nI am interested in acquiring abqarchitect.com.\n\nName:\nEmail:\nOffer or intended use:\n\nBest regards,\n",
)}`;

export type Faq = { id: string; q: string; a: string };

export const faqs: Faq[] = [
  {
    id: "for-sale",
    q: "Is abqarchitect.com for sale?",
    a: "Yes. It is a one-time domain purchase with a full ownership transfer. The asking price is $14,997 USD. Serious offers at or above $9,500 are reviewed. You are buying the domain name only — not an architecture practice, a client list, or a ready-made business.",
  },
  {
    id: "seller",
    q: "Who is selling it, and how do I reach them?",
    a: "The name is offered by Desert Rich. Write to sales@desertrich.com or use the inquiry form on this site. The form opens an email draft to that address. Nothing is sent until you send the email. This website is the sales page for the domain. It is not a design studio and it does not take architecture commissions.",
  },
  {
    id: "included",
    q: "What does the buyer actually receive?",
    a: "The abqarchitect.com registration, moved by registrar push or authorization code — your choice. Escrow is included so the funds and the name change hands together. After transfer there is no fee to the seller. You renew the .com with your own registrar at the normal registry rate.",
  },
  {
    id: "process",
    q: "How does the purchase work?",
    a: "Send your name, email, and either acceptance of $14,997 or an offer at or above $9,500. If both sides agree, escrow is opened. You fund escrow, the domain is pushed or the auth code is released, and escrow pays the seller once you control the name. Most transfers finish within one to five business days.",
  },
  {
    id: "worth",
    q: "Why would a firm pay for this instead of a coined brand?",
    a: "abqarchitect.com matches how people look up an architect in Albuquerque: “ABQ architect,” “Albuquerque architect,” and “architect ABQ.” It is 13 letters, a .com, and it already says the city and the profession. That combination is scarce. The name does not guarantee rankings, traffic, or revenue. It is the clearest brand and relevance signal available for this market.",
  },
  {
    id: "use",
    q: "Can a firm, studio, or developer use it?",
    a: "Yes. Architecture firms use it as the company site. Developers and design-build groups use it for a project office. Investors hold it as a category name. After transfer you can point the domain at any host.",
  },
  {
    id: "offer",
    q: "Is the price negotiable?",
    a: "The asking price is $14,997. Offers under $9,500 are not considered. A short note on who you are and how you will use the name is more useful than a low opening number.",
  },
];

export function graphSchema(description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}#website`,
        name: site.domain,
        url: site.url,
        description,
        inLanguage: "en-US",
        publisher: { "@id": `${site.url}#seller` },
      },
      {
        "@type": "WebPage",
        "@id": `${site.url}#webpage`,
        url: site.url,
        name: homeTitle,
        description,
        isPartOf: { "@id": `${site.url}#website` },
        about: { "@id": `${site.url}#product` },
        inLanguage: "en-US",
        primaryImageOfPage: site.hero,
      },
      {
        "@type": "Organization",
        "@id": `${site.url}#seller`,
        name: site.seller,
        url: site.sellerUrl,
        email: site.email,
      },
      {
        "@type": "Product",
        "@id": `${site.url}#product`,
        name: "abqarchitect.com Domain",
        description:
          "Premium exact-match domain name for an Albuquerque architect, architecture firm, or developer. Domain name only, transferred with escrow.",
        image: [site.hero],
        category: "Domain name",
        sku: "abqarchitect-com",
        mpn: "abqarchitect-com",
        brand: { "@type": "Brand", name: site.domain },
        offers: {
          "@type": "Offer",
          url: site.url,
          price: site.price,
          priceCurrency: site.currency,
          priceValidUntil: "2027-12-31",
          availability: "https://schema.org/InStock",
          businessFunction: "https://schema.org/Sell",
          itemCondition: "https://schema.org/NewCondition",
          seller: {
            "@type": "Organization",
            name: site.seller,
            url: site.sellerUrl,
            email: site.email,
          },
          shippingDetails: {
            "@type": "OfferShippingDetails",
            shippingRate: {
              "@type": "MonetaryAmount",
              value: "0",
              currency: "USD",
            },
            shippingDestination: {
              "@type": "DefinedRegion",
              addressCountry: "US",
            },
            deliveryTime: {
              "@type": "ShippingDeliveryTime",
              handlingTime: {
                "@type": "QuantitativeValue",
                minValue: 1,
                maxValue: 5,
                unitCode: "DAY",
              },
              transitTime: {
                "@type": "QuantitativeValue",
                minValue: 0,
                maxValue: 0,
                unitCode: "DAY",
              },
            },
          },
          hasMerchantReturnPolicy: {
            "@type": "MerchantReturnPolicy",
            applicableCountry: "US",
            returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
          },
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function faqPageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Domain for sale",
            item: site.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Buying questions",
            item: `${site.url}faq/`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}
