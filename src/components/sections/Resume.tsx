import { Download } from "lucide-react";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { portfolio } from "@/content/portfolio";

const { profile, resume, education, skills, projects } = portfolio;

const resumeSkills = new Set(
  skills
    .flatMap((category) => category.skills)
    .filter((skill) => !skill.websiteOnly)
    .map(({ name }) => name),
);

function SheetBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t border-[#d8e1ec] pt-3">
      <h4 className="font-display font-bold text-[#1b5bcb]">{title}</h4>
      <div className="mt-1">{children}</div>
    </div>
  );
}

/** A short version of the PDF, drawn as a sheet of paper in both themes. */
function ResumeSheet() {
  const contactDetails = [profile.location, profile.email, profile.phone].filter(Boolean);

  return (
    <article
      aria-label="Resume summary"
      className="rounded-md bg-white p-6 text-[0.95rem] leading-normal text-[#0b1f3a] shadow-card sm:p-10"
    >
      <h3 className="text-2xl font-extrabold sm:text-3xl">{resume.name}</h3>
      <p className="mt-1 font-medium">{profile.title}</p>
      <ul className="mt-1 flex flex-wrap gap-x-5 text-[#50617a]">
        {contactDetails.map((detail) => (
          <li key={detail}>
            <Text>{detail}</Text>
          </li>
        ))}
      </ul>

      <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
        <SheetBlock title="Education">
          <p className="font-semibold">{education.degree}</p>
          <p>{education.school}</p>
          <p className="text-[#50617a]">
            Expected graduation: <Text>{education.expectedGraduation}</Text>
          </p>
        </SheetBlock>
        <SheetBlock title="Projects">
          <ul className="space-y-1.5">
            {projects.map(({ slug, name, subtitle }) => (
              <li key={slug}>
                <p className="font-semibold">
                  <Text>{name}</Text>
                </p>
                {subtitle && <p className="text-sm text-[#50617a]">{subtitle}</p>}
              </li>
            ))}
          </ul>
        </SheetBlock>
        <div className="sm:col-span-2">
          <SheetBlock title="Technical skills">
            <p>
              <Text>
                {[...resumeSkills].join(", ")}
              </Text>
            </p>
          </SheetBlock>
        </div>
      </div>
    </article>
  );
}

export function Resume() {
  return (
    <Section id="resume" title="Resume">
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div>
          <p className="text-lg">
            <Text>{resume.summary}</Text>
          </p>
          <ButtonLink
            href={resume.file}
            download={resume.downloadName}
            className="mt-7 w-full sm:w-auto"
          >
            <Download size={18} aria-hidden />
            Download Resume
          </ButtonLink>
          <p className="mt-3 text-sm text-muted">PDF, one page</p>
        </div>
        <ResumeSheet />
      </div>
    </Section>
  );
}
