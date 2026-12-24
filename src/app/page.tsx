import { MovingBackground } from "@/components/effects/MovingBackground";
import { SectionArrival } from "@/components/effects/SectionArrival";
import { BackToTop } from "@/components/layout/BackToTop";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Resume } from "@/components/sections/Resume";
import { Skills } from "@/components/sections/Skills";
import { portfolio } from "@/content/portfolio";
import { siteDescription, siteUrl } from "@/lib/site";

const { profile, education, resume } = portfolio;

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: resume.name,
  alternateName: profile.name,
  description: siteDescription,
  url: siteUrl,
  affiliation: { "@type": "CollegeOrUniversity", name: education.school },
  sameAs: [profile.githubUrl, profile.facebookUrl].filter(Boolean),
};

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-accent px-4 py-3 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <MovingBackground />
      <SectionArrival />
      <Header name={profile.name} />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
