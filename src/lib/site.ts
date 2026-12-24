import { portfolio } from "@/content/portfolio";

/** Set NEXT_PUBLIC_SITE_URL to your real address. Vercel and Netlify fall back to their own. */
function resolveSiteUrl(): string {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const candidate =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelHost && `https://${vercelHost}`) ||
    process.env.URL ||
    "http://localhost:3000";

  return candidate.replace(/\/$/, "");
}

export const siteUrl = resolveSiteUrl();

// The full name comes first because that is what companies type into Google.
const fullName = portfolio.resume.name;

export const siteTitle = `${fullName} (${portfolio.profile.name}) | Computer Science Student`;

export const siteDescription = `Portfolio of ${fullName}, a fourth-year Computer Science student at ${portfolio.education.school} seeking on-the-job training in software development.`;

export const navLinks = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];
