import { siteConfig } from "@/config/site";

/**
 * JSON-LD `Person` schema — helps search engines associate this site with the
 * owner's name. Placeholder social links are omitted so we never publish
 * `sameAs` URLs that 404.
 */
export function PersonSchema() {
  const sameAs = Object.values(siteConfig.links).filter(
    (url) => !url.includes("your-username"),
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: siteConfig.role,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location,
    },
    knowsAbout: [
      "Front-End Development",
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <script
      type="application/ld+json"
      // Serialized server-side from static config — no user input involved.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
