import { siteConfig } from "@/lib/site";
import SiteClient from "./site-client";

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  alternateName: `${siteConfig.name} ${siteConfig.tagline}`,
  description:
    "Desenvolvimento de sites responsivos, landing pages, sistemas web, produtos SaaS e agentes de inteligência artificial para empresas.",
  url: `${siteConfig.url}/`,
  logo: `${siteConfig.url}/brand/tidecode-icon-512.png`,
  image: `${siteConfig.url}/brand/tidecode-logo-light.png`,
  telephone: siteConfig.phoneSchema,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.city,
    addressRegion: siteConfig.region,
    addressCountry: siteConfig.country,
  },
  areaServed: [
    { "@type": "City", name: "Florianópolis" },
    { "@type": "Country", name: "Brasil" },
  ],
  founder: {
    "@type": "Person",
    name: siteConfig.founder,
    jobTitle: "Fundador e desenvolvedor full-stack",
  },
  sameAs: siteConfig.googleBusinessUrl.includes("/search/") ? [] : [siteConfig.googleBusinessUrl],
  availableLanguage: ["Português", "Inglês"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços de desenvolvimento digital",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Landing pages e sites institucionais" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Sistemas web e aplicações full-stack" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Agentes de IA e automação de atendimento" },
      },
    ],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: `${siteConfig.url}/`,
  publisher: { "@id": `${siteConfig.url}/#organization` },
  inLanguage: ["pt-BR", "en"],
};

function jsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(businessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(websiteSchema) }}
      />
      <SiteClient />
    </>
  );
}
