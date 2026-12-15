import { footerAppLinks, footerMeta, footerSocialLinks } from "./constants";

/** Canonical site origin. Used by metadata, sitemap, robots and JSON-LD. */
export const SITE_URL = "https://formezy.com";

export const ORG_ID = "https://safalinfosoft.com/#org";
export const SOFTWARE_ID = `${SITE_URL}/#software`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const absoluteUrl = (path = "/") =>
  path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/**
 * One-line entity definition. Keep it identical everywhere (site, listings,
 * LinkedIn, Capterra/G2) so search and AI engines see one consistent story.
 */
export const FORMEZY_DEFINITION =
  "Formezy is an Enterprise Application Platform by Safal Infosoft for building ERP, CRM, supply chain and operations systems with low-code tools and the AskEzy AI assistant.";

export function organizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Safal Infosoft",
    legalName: footerMeta.companyName,
    url: "https://safalinfosoft.com/",
    foundingDate: "2006",
    description:
      "Safal Infosoft is an Ahmedabad-based enterprise software company, founded in 2006, and the maker of Formezy and Formezy Metal ERP. DataNote ERP is now part of Formezy.",
    email: footerMeta.email,
    telephone: footerMeta.phoneTel,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Shivalik Corporate Park, B/204-205, 132 Feet Ring Rd, Shivranjani Char Rasta, Jodhpur Village",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      postalCode: "380015",
      addressCountry: "IN",
    },
    sameAs: [footerSocialLinks.linkedin],
    brand: [{ "@id": SOFTWARE_ID }, { "@id": "https://metalerp.com/#software" }],
  };
}

export function softwareJsonLd() {
  return {
    "@type": "SoftwareApplication",
    "@id": SOFTWARE_ID,
    name: "Formezy",
    alternateName: ["Formezy EAP", "DataNote ERP"],
    url: `${SITE_URL}/`,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Enterprise Application Platform, Low-code ERP",
    operatingSystem: "Web, iOS, Android",
    description: FORMEZY_DEFINITION,
    image: absoluteUrl("/images/HomeBG.webp"),
    publisher: { "@id": ORG_ID },
    featureList: [
      "Low-code / no-code visual builder",
      "Workflow automation",
      "Agentic workflows",
      "Logic builder",
      "AskEzy AI assistant for live business data",
      "Reporting dashboards",
      "Mobile app for iOS and Android",
      "Integrations with Microsoft 365, Excel, Google Sheets, NetSuite and Oracle",
    ],
    sameAs: [
      footerAppLinks.appStore,
      footerAppLinks.playStore,
      footerSocialLinks.instagram,
      "https://www.capterra.com/p/10033423/Formezy/",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: "Formezy",
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** "March 18, 2024" → "2024-03-18"; returns undefined when unparseable. */
export function toIsoDate(date: string): string | undefined {
  const t = Date.parse(date);
  if (Number.isNaN(t)) return undefined;
  return new Date(t).toISOString().slice(0, 10);
}
