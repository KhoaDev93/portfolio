/**
 * Central site configuration.
 * Edit this single file to replace all placeholder personal info.
 */
export const siteConfig = {
  /** Your display name, shown in the hero and navbar. */
  name: "Khoa Pham",
  role: "Front-End Developer",
  email: "hello@example.com",
  location: "Ho Chi Minh City, Vietnam",
  links: {
    github: "https://github.com/KhoaDev93",
    linkedin: "https://www.linkedin.com/in/pak691993/",
  },
  /** Production URL, used for metadata, sitemap and JSON-LD. */
  url: "https://khoapham-dev.vercel.app",
} as const;

export type SiteConfig = typeof siteConfig;
