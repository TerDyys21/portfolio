export type SkillIcon =
  | "languages"
  | "frontend"
  | "backend"
  | "database"
  | "frameworks"
  | "tools"
  | "other";

export type ActivityIcon =
  | "academic"
  | "team"
  | "research"
  | "technical"
  | "seminar"
  | "volunteer";

export type Skill = {
  name: string;
  /** Optional, in your own words, e.g. "Used in coursework". Leave out to show the name only. */
  level?: string;
};

export type SkillCategory = {
  title: string;
  icon: SkillIcon;
  skills: Skill[];
};

export type Project = {
  slug: string;
  name: string;
  subtitle?: string;
  description: string;
  technologies: string[];
  features: string[];
  /** Leave as "" until you have a link. */
  githubUrl: string;
  /** Leave as "" if there is no live demo. */
  demoUrl: string;
  /** Path inside /public, e.g. "/projects/senas.png". Leave as "" to show the built-in artwork. */
  image: string;
  imageAlt: string;
  artwork: "hand" | "clinic" | "empty";
  /** Featured projects get a large card and appear on the first screen. */
  featured: boolean;
};

export type ActivityEntry = {
  title: string;
  organization?: string;
  date?: string;
  description?: string;
};

export type ActivityGroup = {
  title: string;
  icon: ActivityIcon;
  /** A group with no entries is hidden from the site. */
  entries: ActivityEntry[];
};

export type SchoolEntry = {
  school: string;
  years: string;
  address: string;
};

export type Portfolio = {
  profile: {
    name: string;
    title: string;
    intro: string;
    /** Portrait with a transparent background, shown on a white panel. */
    photo: string;
    location: string;
    email: string;
    phone: string;
    githubUrl: string;
    facebookUrl: string;
  };
  /** Technologies shown on the first screen. Three to six works best. */
  coreTechnologies: string[];
  about: {
    paragraphs: string[];
    highlights: { title: string; text: string }[];
  };
  skills: SkillCategory[];
  projects: Project[];
  education: {
    degree: string;
    school: string;
    /** Printed on the resume PDF. */
    startYear: string;
    academicYear: string;
    expectedGraduation: string;
    achievements: string[];
    certifications: string[];
  };
  activities: ActivityGroup[];
  resume: {
    /** Portrait on the print version of the PDF only (JPG or PNG). Leave as "" for none. */
    photo: string;
    /** The name printed on the PDF resume. Use your full name. */
    name: string;
    file: string;
    downloadName: string;
    summary: string;
    /** Sections with no entries are left out of the public PDF. */
    primaryEducation: SchoolEntry[];
    secondaryEducation: SchoolEntry[];
  };
};
