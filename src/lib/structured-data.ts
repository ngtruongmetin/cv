import { RESUME_DATA_EN } from "@/data/resume-data";
import type { ResumeData } from "@/lib/types";

export function generatePersonStructuredData(data: ResumeData = RESUME_DATA_EN) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: data.name,
    alternateName: data.initials,
    description: data.about,
    url: data.personalWebsiteUrl,
    image: data.avatarUrl,
    sameAs: data.contact.social.map((social) => social.url),
    address: {
      "@type": "PostalAddress",
      addressLocality: data.location,
      addressCountry: "Vietnam",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: data.contact.email,
      telephone: data.contact.tel,
      contactType: "Personal",
    },
    jobTitle: data.about,
    alumniOf: data.education.map((education) => ({
      "@type": "EducationalOrganization",
      name: education.school,
    })),
    knowsAbout: data.skills,
  };
}

export function generateWebPageStructuredData(data: ResumeData = RESUME_DATA_EN) {
  const url = data.personalWebsiteUrl;

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${data.name} - ${data.labels.about}`,
    description: data.about,
    url,
    inLanguage: "en-US",
    isPartOf: {
      "@type": "WebSite",
      name: `${data.name}'s CV`,
      url,
    },
    about: { "@type": "Person", name: data.name, url },
    mainEntity: generatePersonStructuredData(data),
  };
}

export function generateResumeStructuredData(data: ResumeData = RESUME_DATA_EN) {
  const url = data.personalWebsiteUrl;

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${data.name} - ${data.labels.about}`,
    description: data.about,
    url,
    inLanguage: "en-US",
    dateModified: new Date().toISOString(),
    mainEntity: generatePersonStructuredData(data),
  };
}
