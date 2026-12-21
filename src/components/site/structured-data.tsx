import { contactInfo, education, experiences, personalInfo, projects, skillGroups } from "@/data/portfolio";
import { SAME_AS, SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

/** schema.org data so Google understands who this site is about. */
export function StructuredData() {
  const current = experiences[0];
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: personalInfo.name,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: `${personalInfo.name} — ${personalInfo.title}`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: personalInfo.name,
        jobTitle: personalInfo.title,
        description: personalInfo.bio,
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        email: `mailto:${contactInfo.email}`,
        sameAs: SAME_AS,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bhaktapur",
          addressCountry: "NP",
        },
        worksFor: { "@type": "Organization", name: current.company },
        alumniOf: { "@type": "CollegeOrUniversity", name: education.institution },
        knowsAbout: skillGroups.flatMap((g) => g.items).slice(0, 25),
        hasOccupation: {
          "@type": "Occupation",
          name: personalInfo.title,
          skills: skillGroups.flatMap((g) => g.items).join(", "),
        },
        subjectOf: projects
          .filter((p) => p.liveUrl)
          .slice(0, 8)
          .map((p) => ({
            "@type": "CreativeWork",
            name: p.title,
            url: p.liveUrl,
            description: p.description,
          })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON from our own data; "<" escaped so it can't close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
