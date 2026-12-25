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
  "abqarchitect.com | Albuquerque Architecture Resource & Domain For Sale";

export const homeDescription =
  "abqarchitect.com is an exact-match .com domain for an Albuquerque architect, firm, or studio, paired with local guides on Albuquerque architecture styles, climate design, and IDO permitting. Serious offers considered.";

export const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
  "Offer: abqarchitect.com",
)}`;

export const guides = [
  {
    href: "/albuquerque-architecture-styles/",
    title: "Albuquerque Architecture Styles",
    desc: "Pueblo Revival, Territorial Revival, Mid-Century Modern, and contemporary high-desert vernaculars.",
  },
  {
    href: "/high-desert-climate-design/",
    title: "High-Desert Climate Design",
    desc: "Designing for 5,312-ft elevation, diurnal temperature swings, solar orientation, thermal mass, and monsoon drainage.",
  },
  {
    href: "/permitting-and-zoning-abq/",
    title: "Permitting & Zoning in ABQ",
    desc: "City of Albuquerque Integrated Development Ordinance (IDO), Planning review, and Historic Preservation Overlay Zones.",
  },
  {
    href: "/residential-architects-albuquerque/",
    title: "Residential Architecture in Albuquerque",
    desc: "Custom homes and remodels across Sandia Heights, North Valley, Foothills, Nob Hill, and Los Ranchos.",
  },
  {
    href: "/commercial-and-civic-architecture/",
    title: "Commercial & Civic Architecture",
    desc: "Central Avenue / Route 66 adaptive reuse, Downtown and Nob Hill infill, healthcare, and campus projects.",
  },
  {
    href: "/architect-selection-guide-albuquerque/",
    title: "Architect Selection Guide (NMBEA & AIA)",
    desc: "Verifying New Mexico architect licensure and understanding Schematic, Design Development, CD, and CA phases.",
  },
  {
    href: "/brand-and-seo-value/",
    title: "Brand & Local Search Positioning",
    desc: "Why exact-match ABQ wording works as a firm homepage, client portal, and AI-ready domain hub.",
  },
] as const;

export type Faq = { id: string; q: string; a: string };

export const faqs: Faq[] = [
  {
    id: "for-sale",
    q: "Is abqarchitect.com for sale?",
    a: "Yes. abqarchitect.com is available for one-time domain acquisition with full ownership transfer. Serious offers considered. Only the domain registration is for sale — not an operating architecture firm, client list, or design practice.",
  },
  {
    id: "how-to-inquire",
    q: "How do I submit an offer or inquiry?",
    a: "Email sales@desertrich.com with your offer and intended use. This website is an informational concept and domain-for-sale resource; it is not an operating architecture firm and does not take architectural commissions.",
  },
  {
    id: "included",
    q: "What does the buyer receive?",
    a: "Full ownership of the abqarchitect.com domain registration, transferred by registrar push or authorization code — your choice. Ownership transfers through an escrow provider chosen by buyer and seller. After transfer, you renew the .com with your own registrar at standard registry rates.",
  },
  {
    id: "process",
    q: "How does the domain transfer work?",
    a: "Send your offer and contact details to sales@desertrich.com. Once both sides agree on terms, an escrow provider chosen by buyer and seller holds funds while the domain is pushed or transferred by auth code. Most transfers finish within one to five business days.",
  },
  {
    id: "hub-use",
    q: "How can an Albuquerque architecture firm use abqarchitect.com?",
    a: "A practice can run its primary portfolio website, client portal, project-intake workflow, and AI studio assistant from abqarchitect.com. Only the domain name registration is included in the sale — the buyer builds and operates its own systems after transfer.",
  },
  {
    id: "albuquerque-codes",
    q: "What local rules shape architecture projects in Albuquerque?",
    a: "Projects inside city limits follow the City of Albuquerque Integrated Development Ordinance (IDO), adopted New Mexico building and energy codes, and Historic Preservation Overlay rules in districts like Old Town, Huning Highland, Fourth Ward, and Silver Hill. Licensed architects in New Mexico are regulated by the New Mexico Board of Examiners for Architects (NMBEA).",
  },
  {
    id: "high-desert",
    q: "What defines Albuquerque high-desert architecture?",
    a: "At roughly 5,312 feet in the Rio Grande Valley, Albuquerque architecture balances high-altitude sunlight, wide day-to-night temperature swings, monsoon drainage, and Sandia Mountain views through passive solar orientation, deep overhangs, thermal mass, and drought-adapted site design.",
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
    ],
  };
}

export function subpageSchema(opts: {
  pathname: string;
  crumb: string;
  title: string;
  description: string;
  image?: string;
  isArticle?: boolean;
}) {
  const norm = opts.pathname.endsWith("/") ? opts.pathname : `${opts.pathname}/`;
  const pageUrl = new URL(norm, site.url).toString();
  const graph: Record<string, any>[] = [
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
      name: opts.title,
      description: opts.description,
      isPartOf: { "@id": `${site.url}#website` },
      inLanguage: "en-US",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "abqarchitect.com", item: site.url },
        { "@type": "ListItem", position: 2, name: opts.crumb, item: pageUrl },
      ],
    },
  ];
  if (opts.isArticle) {
    graph.push({
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: opts.title,
      description: opts.description,
      mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
      image: opts.image ? [opts.image] : [site.hero],
      inLanguage: "en-US",
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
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
          { "@type": "ListItem", position: 1, name: "abqarchitect.com", item: site.url },
          { "@type": "ListItem", position: 2, name: "FAQ", item: `${site.url}faq/` },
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
