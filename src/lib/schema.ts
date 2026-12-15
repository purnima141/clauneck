import {
  AGENCY_FAQS,
  MOBILE_APP_PORTFOLIO,
  SERVICE_PILLARS,
  SITE_CONFIG,
  WEBSITE_PORTFOLIO,
} from "@/data/site-content";

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_CONFIG.domain}/#organization`,
    name: SITE_CONFIG.companyName,
    alternateName: SITE_CONFIG.shortName,
    url: SITE_CONFIG.domain,
    logo: `${SITE_CONFIG.domain}/images/logo.png`,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    foundingDate: SITE_CONFIG.foundedYear,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_CONFIG.location.city,
      addressRegion: SITE_CONFIG.location.region,
      addressCountry: SITE_CONFIG.location.country,
    },
    sameAs: [
      SITE_CONFIG.social.linkedin,
      SITE_CONFIG.social.github,
      SITE_CONFIG.social.x,
    ],
    knowsAbout: [
      "Website Development",
      "Application Development",
      "Digital Marketing",
      "Brand Building",
      "Digital Growth Consulting",
      "Technical SEO and AEO",
      "Next.js Engineering",
    ],
  };
}

export function getProfessionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_CONFIG.domain}/#service`,
    name: SITE_CONFIG.companyName,
    url: SITE_CONFIG.domain,
    image: `${SITE_CONFIG.domain}/images/logo.png`,
    description: SITE_CONFIG.description,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    areaServed: "Worldwide",
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_CONFIG.location.city,
      addressRegion: SITE_CONFIG.location.region,
      addressCountry: SITE_CONFIG.location.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.location.latitude,
      longitude: SITE_CONFIG.location.longitude,
    },
    serviceType: [
      "Website Development",
      "Application Development",
      "Digital Marketing",
      "Brand Building",
      "Digital Growth Consulting",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital Growth Partner Services",
      itemListElement: SERVICE_PILLARS.map((pillar) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: pillar.schemaName,
          description: pillar.aeoDefinition,
          url: `${SITE_CONFIG.domain}/services/${pillar.slug}`,
        },
      })),
    },
  };
}

export function getPortfolioSchema() {
  const websiteSchemas = WEBSITE_PORTFOLIO.map((site) => ({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description: site.summary,
    genre: site.category,
    creator: {
      "@type": "Organization",
      name: SITE_CONFIG.companyName,
      url: SITE_CONFIG.domain,
    },
  }));

  const appSchemas = MOBILE_APP_PORTFOLIO.map((app) => ({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.name,
    operatingSystem: "Android",
    applicationCategory: app.applicationCategory,
    description: app.summary,
    installUrl: app.playStoreUrl,
    url: app.playStoreUrl,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.companyName,
      url: SITE_CONFIG.domain,
    },
  }));

  return [...websiteSchemas, ...appSchemas];
}

export function getFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: AGENCY_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_CONFIG.domain}${item.path}`,
    })),
  };
}
