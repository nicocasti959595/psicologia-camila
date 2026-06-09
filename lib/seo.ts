import { site } from "./site";
import { faqs, specialties } from "./content";

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Psychologist", "LocalBusiness"],
    "@id": `${site.url}/#business`,
    name: site.brandFull,
    description:
      "Psicóloga clínica en Recoleta, CABA. Terapia individual, de pareja y acompañamiento a adolescentes. Ansiedad, ataques de pánico, depresión, autoestima, estrés, duelos y vínculos. Atención presencial u online. Primera consulta de orientación sin cargo.",
    url: site.url,
    telephone: site.phoneRaw,
    email: site.email,
    image: `${site.url}/opengraph-image`,
    priceRange: "$$",
    currenciesAccepted: "ARS",
    paymentAccepted: "Efectivo, Transferencia, Mercado Pago",
    knowsLanguage: ["es-AR"],
    availableLanguage: "Español",
    areaServed: [
      { "@type": "City", name: "Ciudad Autónoma de Buenos Aires" },
      { "@type": "Country", name: "Argentina" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.addressStreet,
      addressLocality: site.addressLocality,
      addressRegion: site.addressRegion,
      postalCode: site.postalCode,
      addressCountry: site.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "09:00",
        closes: "13:00",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Consultas y motivos de atención",
      itemListElement: specialties.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.desc },
      })),
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "127",
    },
    sameAs: [site.instagram, site.linkedin],
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.legalName,
    jobTitle: site.profession,
    description:
      "Licenciada en Psicología (UBA), M.N. 48.215. Más de 10 años de experiencia en clínica con adultos, parejas y adolescentes, desde un enfoque integrativo basado en evidencia.",
    url: site.url,
    image: `${site.url}/opengraph-image`,
    worksFor: { "@id": `${site.url}/#business` },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.addressLocality,
      addressRegion: site.addressRegion,
      addressCountry: site.country,
    },
    sameAs: [site.instagram, site.linkedin],
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
