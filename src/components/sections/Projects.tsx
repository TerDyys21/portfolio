import { Check, ExternalLink } from "lucide-react";
import { ProjectMedia } from "@/components/artwork/ProjectMedia";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { portfolio } from "@/content/portfolio";
import type { Project } from "@/content/types";

function ProjectLinks({ name, githubUrl, demoUrl }: Project) {
  if (!githubUrl && !demoUrl) return null;

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {githubUrl && (
        <ButtonLink
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          aria-label={`View ${name} code on GitHub`}
        >
          <GithubIcon size={18} />
          View code
        </ButtonLink>
      )}
      {demoUrl && (
        <ButtonLink
          href={demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open the ${name} live demo`}
        >
          <ExternalLink size={18} aria-hidden />
          Live demo
        </ButtonLink>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { slug, name, subtitle, description, technologies, features, featured } = project;

  return (
    <article
      id={slug}
      aria-labelledby={`${slug}-title`}
      className={`overflow-hidden rounded-3xl bg-surface shadow-card ${
        featured ? "group grid md:col-span-2 lg:grid-cols-2" : ""
      }`}
    >
      <ProjectMedia
        project={project}
        sizes={featured ? "(min-width: 1024px) 544px, 100vw" : "(min-width: 768px) 544px, 100vw"}
        className={featured ? "min-h-72 sm:min-h-96 lg:min-h-[34rem] lg:group-even:order-last" : "aspect-video"}
      />
      <div className={featured ? "p-6 sm:p-10" : "p-6 sm:p-8"}>
        <h3
          id={`${slug}-title`}
          className={featured ? "text-4xl font-extrabold sm:text-5xl" : "text-2xl font-bold"}
        >
          <Text>{name}</Text>
        </h3>
        {subtitle && <p className="mt-3 font-display text-lg font-semibold">{subtitle}</p>}
        <p className="mt-3 text-muted">
          <Text>{description}</Text>
        </p>
        <h4 className="mt-6 font-semibold">Key features</h4>
        <ul className="mt-2 space-y-1.5">
          {features.map((feature) => (
            <li key={feature} className="flex gap-2.5">
              <Check size={18} aria-hidden className="mt-1 shrink-0 text-accent" />
              <span>
                <Text>{feature}</Text>
              </span>
            </li>
          ))}
        </ul>
        <h4 className="mt-6 mb-3 font-semibold">Built with</h4>
        <TagList items={technologies} label={`Technologies used in ${name}`} />
        <ProjectLinks {...project} />
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Featured projects">
      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {portfolio.projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
