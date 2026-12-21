import { contactInfo, personalInfo } from "@/data/portfolio";

/**
 * The site's public address, used for canonical links, Open Graph and the
 * sitemap. Order: NEXT_PUBLIC_SITE_URL → Vercel's production domain (your
 * custom domain once one is set) → the vercel.app address.
 */
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) return `https://${vercelProd}`;
  return "https://anil-dev.vercel.app";
}

export const SITE_URL = resolveSiteUrl();

export const SITE_TITLE = `${personalInfo.name} — ${personalInfo.title}`;

export const SITE_DESCRIPTION =
  "Frontend-focused full stack developer with 5+ years building fast, accessible web products with React, Next.js, TypeScript and Node.js. 18 live products shipped — SaaS, e-commerce and booking platforms. Open to remote roles.";

export const SAME_AS = [contactInfo.linkedin, contactInfo.github];
