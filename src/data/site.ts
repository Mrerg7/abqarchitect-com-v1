export const site = {
  domain: "abqarchitect.com",
  name: "abqarchitect.com",
  url: "https://abqarchitect.com/",
  currency: "USD",
  email: "sales@desertrich.com",
  hero: "https://imagedelivery.net/-sPAUAWeA405NiWJ0SNIQA/7df816c6-7e7f-45d8-c9c8-0295ca077c00/public",
  home: "https://imagedelivery.net/-sPAUAWeA405NiWJ0SNIQA/210d9d42-0c8b-4a3a-ddad-70f8ec3e5b00/public",
  detail: "https://imagedelivery.net/-sPAUAWeA405NiWJ0SNIQA/fa67e4b3-c0b5-4d03-1a8c-97281c047600/public",
} as const;

export const homeTitle =
  "abqarchitect.com | Albuquerque Architecture Guide & Domain For Sale";

export const homeDescription =
  "abqarchitect.com is an exact-match .com domain for an Albuquerque architect, design studio, or developer, paired with an Albuquerque high-desert architecture and permitting guide. Serious offers considered.";

export const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
  "Offer: abqarchitect.com",
)}`;

export type Faq = { id: string; q: string; a: string };

export const faqs: Faq[] = [
  {
    id: "for-sale",
    q: "Is abqarchitect.com for sale?",
    a: "Yes. abqarchitect.com is available for one-time domain acquisition with full ownership transfer. Serious offers considered. You are acquiring the domain name only — not an operating architecture practice, a client list, or design services.",
  },
  {
    id: "how-to-inquire",
    q: "How do I submit an offer or inquiry?",
    a: "Email sales@desertrich.com with your offer and intended use. This website is an informational concept and domain-for-sale page; it is not an operating architecture firm and does not take architectural commissions.",
  },
  {
    id: "included",
    q: "What does the buyer receive?",
    a: "Full ownership of the abqarchitect.com domain registration, transferred by registrar push or authorization code — your choice. Ownership transfers through an escrow provider chosen by buyer and seller. After transfer, you renew the .com with your own registrar at standard registry rates.",
  },
  {
    id: "process",
    q: "How does the domain transfer work?",
    a: "Send your offer and contact details to sales@desertrich.com. Once both sides agree on terms, an escrow provider chosen by buyer and seller holds funds while the domain is pushed or transferred by auth code. Most transfers complete within one to five business days.",
  },
  {
    id: "worth",
    q: "Why does an exact-match local domain matter for an Albuquerque firm?",
    a: "abqarchitect.com matches how clients search in central New Mexico: “ABQ architect,” “Albuquerque architect,” and “architect ABQ.” It is 13 letters, a .com, and states both the city and the profession immediately. While no domain guarantees search rankings or traffic, exact local wording gives a firm clear brand recall.",
  },
  {
    id: "albuquerque-codes",
    q: "What local rules shape architecture projects in Albuquerque?",
    a: "Projects inside city limits follow the City of Albuquerque Integrated Development Ordinance (IDO), adopted New Mexico building and energy codes, and Historic Preservation Overlay rules in districts like Old Town, Huning Highland, and Fourth Ward. Licensed architects practicing in New Mexico are regulated by the New Mexico Board of Examiners for Architects (NMBEA).",
  },
  {
    id: "high-desert",
    q: "What defines Albuquerque high-desert architecture?",
    a: "At roughly 5,300 feet in the Rio Grande Valley, Albuquerque architecture balances intense high-altitude sunlight, wide day-to-night temperature swings, and Sandia Mountain views. Common strategies include passive solar orientation, deep overhangs, thermal-mass walls such as adobe or insulated concrete, and drought-adapted site design.",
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
      },
      {
        "@type": "WebPage",
        "@id": `${site.url}#webpage`,
        url: site.url,
        name: homeTitle,
        description,
        isPartOf: { "@id": `${site.url}#website` },
        about: { "@id": `${site.url}#domain` },
        inLanguage: "en-US",
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: site.hero,
          width: 1600,
          height: 1000,
        },
      },
      {
        "@type": "Thing",
        "@id": `${site.url}#domain`,
        name: "abqarchitect.com",
        description:
          "Exact-match .com domain name for an Albuquerque architect, architecture studio, or developer. Domain-only sale; serious offers considered.",
        url: site.url,
        image: [site.hero, site.home, site.detail],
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

export function guidePageSchema(title: string, description: string) {
  const pageUrl = `${site.url}albuquerque-architecture/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}#website`,
        name: site.domain,
        url: site.url,
        inLanguage: "en-US",
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        isPartOf: { "@id": `${site.url}#website` },
        inLanguage: "en-US",
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: site.home,
          width: 1200,
          height: 750,
        },
      },
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: title,
        description,
        mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
        image: [site.home, site.detail, site.hero],
        inLanguage: "en-US",
        about: [
          { "@type": "Thing", name: "Albuquerque architecture" },
          { "@type": "Thing", name: "High-desert passive solar design" },
          { "@type": "Thing", name: "City of Albuquerque Integrated Development Ordinance" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "abqarchitect.com",
            item: site.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Albuquerque Architecture Guide",
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export function faqPageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}#website`,
        name: site.domain,
        url: site.url,
        inLanguage: "en-US",
      },
      {
        "@type": "WebPage",
        "@id": `${site.url}faq/#webpage`,
        url: `${site.url}faq/`,
        name: "Buying abqarchitect.com & Albuquerque Architecture FAQ",
        isPartOf: { "@id": `${site.url}#website` },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "abqarchitect.com",
            item: site.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Questions",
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
