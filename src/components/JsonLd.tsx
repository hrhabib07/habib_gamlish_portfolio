import { assets, profileKnowledge, siteConfig } from "@/lib/site";

export function JsonLd() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: profileKnowledge.fullName,
    alternateName: [...siteConfig.alternateName],
    url: siteConfig.url,
    image: assets.profile,
    email: siteConfig.email,
    jobTitle: profileKnowledge.roles,
    description: profileKnowledge.summary,
    knowsAbout: profileKnowledge.skills,
    knowsLanguage: ["English", "Bengali"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Sylhet",
      addressCountry: "BD",
    },
    nationality: {
      "@type": "Country",
      name: "Bangladesh",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profileKnowledge.education.school,
    },
    worksFor: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#gamlish`,
      name: "Gamlish",
      url: siteConfig.links.gamlish,
    },
    founder: {
      "@type": "Organization",
      name: "Gamlish",
      url: siteConfig.links.gamlish,
    },
    sameAs: [
      siteConfig.links.linkedin,
      siteConfig.links.github,
      siteConfig.links.gamlish,
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "professional",
      email: siteConfig.email,
      availableLanguage: ["English", "Bengali"],
    },
  };

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#gamlish`,
    name: profileKnowledge.gamlish.name,
    url: profileKnowledge.gamlish.url,
    logo: assets.logo,
    description: profileKnowledge.gamlish.tagline,
    foundingDate: "2026-01",
    founder: {
      "@id": `${siteConfig.url}/#person`,
    },
    sameAs: [siteConfig.links.gamlish],
    areaServed: {
      "@type": "Country",
      name: "Bangladesh",
    },
  };

  const software = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${siteConfig.url}/gamlish#app`,
    name: "Gamlish",
    url: profileKnowledge.gamlish.url,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    description: profileKnowledge.gamlish.tagline,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
    },
    creator: {
      "@id": `${siteConfig.url}/#person`,
    },
    datePublished: profileKnowledge.gamlish.launched,
    featureList: [
      "Gamified English learning",
      "21 interactive missions",
      "4-week learning journey",
      "XP leaderboard",
    ],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.title,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en",
    publisher: {
      "@id": `${siteConfig.url}/#person`,
    },
    about: {
      "@id": `${siteConfig.url}/#person`,
    },
    potentialAction: {
      "@type": "CommunicateAction",
      target: `mailto:${siteConfig.email}`,
    },
  };

  const profilePage = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteConfig.url}/#profilepage`,
    url: siteConfig.url,
    name: siteConfig.title,
    description: siteConfig.description,
    mainEntity: {
      "@id": `${siteConfig.url}/#person`,
    },
    dateModified: new Date().toISOString().slice(0, 10),
  };

  const graph = {
    "@context": "https://schema.org",
    "@graph": [person, organization, software, website, profilePage],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
