import { Download, UserRound } from "lucide-react";
import Image from "next/image";
import { ProjectMedia } from "@/components/artwork/ProjectMedia";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { container } from "@/components/ui/Section";
import { TagList } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { portfolio } from "@/content/portfolio";

const { profile, coreTechnologies, projects, resume } = portfolio;

function Portrait() {
  return (
    <div className="relative mx-auto aspect-[5/6] w-full max-w-72 overflow-hidden rounded-3xl bg-white shadow-card sm:max-w-80 lg:max-w-none">
      {profile.photo ? (
        <Image
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          fill
          preload
          sizes="(min-width: 1024px) 368px, 320px"
          className="object-contain object-bottom"
        />
      ) : (
        <div className="grid h-full place-content-center justify-items-center gap-3 text-[#50617a]">
          <UserRound size={72} strokeWidth={1.25} aria-hidden />
          <span className="placeholder-text text-sm">[Your photo]</span>
        </div>
      )}
    </div>
  );
}

export function Hero() {
  const featured = projects.filter((project) => project.featured);

  return (
    <section id="top" aria-label="Introduction" className="pt-10 pb-14 sm:pt-14">
      <div className={container}>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_23rem] lg:gap-14">
          <div>
            <h1 className="text-[4rem] leading-none font-extrabold tracking-[-0.045em] sm:text-8xl lg:text-[7.5rem]">
              <Text>{profile.name}</Text>
            </h1>
            <p className="mt-6 font-display text-xl font-semibold text-accent sm:text-2xl">
              {profile.title}
            </p>
            <p className="mt-4 max-w-xl text-lg text-muted">
              <Text>{profile.intro}</Text>
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href="#projects" className="w-full sm:w-auto">
                View My Projects
              </ButtonLink>
              <ButtonLink
                href={resume.file}
                download={resume.downloadName}
                variant="secondary"
                className="w-full sm:w-auto"
              >
                <Download size={18} aria-hidden />
                Download Resume
              </ButtonLink>
              <SocialLinks />
            </div>
          </div>
          <Portrait />
        </div>

        <div className="mt-10 grid gap-x-10 gap-y-8 border-t border-line pt-8 lg:mt-12 lg:grid-cols-[15rem_1fr]">
          <div>
            <h2 className="mb-3 text-lg font-bold">Works with</h2>
            <TagList items={coreTechnologies} label="Core technologies" />
          </div>
          <div>
            <h2 className="mb-3 text-lg font-bold">Has built</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {featured.map((project) => (
                <li key={project.slug}>
                  <a
                    href={`#${project.slug}`}
                    className="group flex h-full items-center gap-4 rounded-xl bg-surface p-3 shadow-card"
                  >
                    <ProjectMedia
                      project={project}
                      sizes="80px"
                      compact
                      className="size-20 shrink-0 rounded-lg"
                    />
                    <span>
                      <span className="block font-display text-lg leading-tight font-bold group-hover:text-accent">
                        <Text>{project.name}</Text>
                      </span>
                      {project.subtitle && (
                        <span className="mt-1 block text-sm leading-snug text-muted">
                          {project.subtitle}
                        </span>
                      )}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
