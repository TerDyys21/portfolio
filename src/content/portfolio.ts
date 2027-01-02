import type { Portfolio } from "./types";

/**
 * EVERYTHING PERSONAL ON THE SITE LIVES IN THIS FILE.
 *
 * - Text in [square brackets] is a placeholder. It is highlighted on the site
 *   until you replace it.
 * - Links and images set to "" are not filled in yet.
 * - Lines ending in "// DRAFT" are sample answers. Correct them, then delete the "// DRAFT" note.
 * - Run `npm run check:content` to list everything that is still missing.
 */
export const portfolio: Portfolio = {
  profile: {
    name: "Ter_dyy",
    title: "Computer Science Student | Aspiring Software Developer",
    intro:
      "I enjoy programming, learning how technology works, and building software for real people. I'm looking for an on-the-job training placement where I can contribute and keep learning.",
    // Looks best with a transparent background. The photo on the resume PDF is set under `resume`.
    photo: "/profile-cutout.webp",
    location: "Biliran, Philippines",
    email: "dextergesulga14@gmail.com",
    // Optional. Leave as "" to hide the phone number.
    phone: "",
    githubUrl: "https://github.com/TerDyys21",
    facebookUrl: "https://www.facebook.com/dexter.gesulga.71",
  },

  coreTechnologies: ["Java", "JavaScript", "PHP", "MySQL"],

  about: {
    paragraphs: [
      "I'm a fourth-year Bachelor of Science in Computer Science student at Biliran Province State University. I'm most interested in software development: taking a problem someone actually has and working out how a program can help.",
      "My projects are where I do most of my technical learning. SEÑAS looks at communication at home through Filipino Sign Language, and Baby Moms Care Clinic looks at how a clinic manages pregnancy care.",
    ],
    highlights: [
      {
        title: "How I solve problems",
        text: "I break a problem into smaller parts, test each one, and use what fails to decide what to try next.",
      },
      {
        title: "What I'm learning",
        text: "Building web applications, working with databases, and using computer vision to recognize sign language.",
      },
      {
        title: "What I want from OJT",
        text: "To work on real software with an experienced team, take feedback well, and learn how professional developers plan, review, and ship their work.",
      },
      {
        title: "Where I'm headed",
        text: "A career as a software developer, building applications that solve everyday problems.",
      },
    ],
  },

  skills: [
    {
      title: "Programming languages",
      icon: "languages",
      skills: [{ name: "Java" }, { name: "JavaScript" }, { name: "PHP" }],
    },
    {
      title: "Frontend development",
      icon: "frontend",
      skills: [{ name: "HTML" }, { name: "CSS" }, { name: "Responsive design" }],
    },
    {
      title: "Backend development",
      icon: "backend",
      skills: [{ name: "PHP" }, { name: "CRUD applications" }],
    },
    {
      title: "Database management",
      icon: "database",
      skills: [{ name: "MySQL" }, { name: "Database design" }],
    },
    {
      title: "Frameworks and libraries",
      icon: "frameworks",
      skills: [{ name: "Bootstrap" }, { name: "OpenCV" }, { name: "MediaPipe" }],
    },
    {
      title: "Development tools",
      icon: "tools",
      skills: [{ name: "Visual Studio Code" }, { name: "Git" }, { name: "GitHub" }, { name: "XAMPP" }],
    },
    {
      title: "Other skills",
      icon: "other",
      skills: [
        { name: "Object-oriented programming" },
        { name: "Data structures" },
        { name: "Debugging" },
        { name: "Willing to learn" },
      ],
    },
  ],

  // To add a project, copy one of these blocks and change its slug and details.
  projects: [
    {
      slug: "senas",
      name: "SEÑAS",
      subtitle: "Real-Time Filipino Sign Language Translation System for Household Communication",
      description:
        "A system that translates Filipino Sign Language in real time, designed to help people in the same household communicate with each other.",
      technologies: ["Java", "OpenCV", "MediaPipe"],
      features: [
        "Translates signs in real time",
        "Focuses on Filipino Sign Language",
        "Designed for everyday conversations at home",
      ],
      githubUrl: "",
      demoUrl: "",
      image: "",
      imageAlt: "Screenshot of the SEÑAS translation system",
      artwork: "senas",
      featured: true,
    },
    {
      slug: "baby-moms-care-clinic",
      name: "Baby Moms Care Clinic",
      subtitle: "A Pregnancy and Clinic Management Web Application",
      description:
        "A web application that brings pregnancy care and clinic management together in one place.",
      technologies: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
      features: [
        "Organizes pregnancy care information",
        "Supports day-to-day clinic management",
        "Runs in a web browser",
      ],
      githubUrl: "",
      demoUrl: "",
      image: "",
      imageAlt: "Screenshot of the Baby Moms Care Clinic web application",
      artwork: "clinic",
      featured: true,
    },
  ],

  education: {
    degree: "Bachelor of Science in Computer Science",
    school: "Biliran Province State University",
    academicYear: "2026-2027",
    expectedGraduation: "2027",
    // Hidden while empty. Add only real ones, e.g. ["Certification name, issuer, 2026"].
    achievements: [],
    certifications: [],
  },

  // Groups with no entries are hidden. To show one, add entries like those in "Academic projects".
  activities: [
    {
      title: "Academic projects",
      icon: "academic",
      entries: [
        {
          title: "SEÑAS",
          description:
            "Worked on a system that translates Filipino Sign Language in real time for communication at home.",
        },
        {
          title: "Baby Moms Care Clinic",
          description: "Worked on a web application for pregnancy care and clinic management.",
        },
      ],
    },
    { title: "Team collaborations", icon: "team", entries: [] },
    { title: "Research experience", icon: "research", entries: [] },
    { title: "Technical activities", icon: "technical", entries: [] },
    { title: "Seminars and workshops", icon: "seminar", entries: [] },
    { title: "Volunteer and organizations", icon: "volunteer", entries: [] },
  ],
  resume: {
    // Printed on the PDF. Companies expect your full name here.
    name: "Dexter S. Gesulga",
    photo: "/profile-formal.jpg",
    // After changing this file, run `npm run resume` to update the PDF.
    // To use your own PDF instead, replace /public/resume.pdf and do not run that command.
    file: "/resume.pdf",
    downloadName: "Dexter-Gesulga-Resume.pdf",
    summary:
      "Fourth-year Computer Science student at Biliran Province State University seeking an on-the-job training placement in software development. I want to apply what I have learned from my web and sign language projects to real software, strengthen my programming and database skills, and learn from an experienced team how professional developers plan, review, and ship their work.",
    portfolioUrl: "https://dexter-gesulga.vercel.app",
    skills: [
      { label: "Programming", text: "Java, JavaScript, PHP" },
      { label: "Web development", text: "HTML, CSS, Bootstrap" },
      { label: "Database", text: "MySQL" },
      { label: "Computer vision", text: "OpenCV, MediaPipe" },
      { label: "Tools", text: "Git, GitHub, Visual Studio Code, XAMPP" },
      { label: "Personal", text: "Problem solving, willing to learn, open to feedback" },
    ],
    projects: [
      { label: "SEÑAS", text: "Translates Filipino Sign Language in real time for use at home." },
      {
        label: "Baby Moms Care Clinic",
        text: "Web application for pregnancy care and clinic management.",
      },
    ],
    previousSchools: [{ label: "Secondary", text: "Almeria National High School" }],
  },
};
