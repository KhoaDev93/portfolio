/**
 * Central site configuration.
 * Edit this single file to replace all placeholder personal info.
 */
export const siteConfig = {
  /** Your display name, shown in the hero and navbar. */
  name: "Khoa Pham",
  /** Short initials used as the navbar logo. */
  initials: "KP",
  role: "Front-End Developer",
  email: "hello@example.com",
  location: "Ho Chi Minh City, Vietnam",
  links: {
    github: "https://github.com/your-username",
    linkedin: "https://www.linkedin.com/in/your-username",
  },
  /** Production URL, used for metadata, sitemap and JSON-LD. */
  url: "https://portfolio-psi-lake-44.vercel.app",
} as const;

export type SiteConfig = typeof siteConfig;
