import { Download } from "lucide-react";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { portfolio } from "@/content/portfolio";
import type { ResumeRow } from "@/content/types";

const { profile, resume, education } = portfolio;

function SheetBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="border-b border-black pb-1 font-display font-bold">{title}</h4>
      <dl className="mt-2 space-y-1.5">{children}</dl>
    </div>
  );
}

function SheetRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="sm:grid sm:grid-cols-[11rem_1fr] sm:gap-x-4">
      <dt className="font-semibold">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

const toRow = ({ label, text }: ResumeRow) => (
  <SheetRow key={label} label={label}>
    {text}
  </SheetRow>
);

/** A short version of the PDF, drawn as a sheet of paper in both themes. Personal details stay in the PDF. */
function ResumeSheet() {
  const contactDetails = [profile.location, profile.email, profile.phone].filter(Boolean);

  return (
    <article
      aria-label="Resume summary"
      className="space-y-6 rounded-md bg-white p-6 text-[0.95rem] leading-normal text-black shadow-card sm:p-10"
    >
      <div>
        <h3 className="text-2xl font-extrabold sm:text-3xl">{resume.name}</h3>
        <ul className="mt-1 flex flex-wrap gap-x-5">
          {contactDetails.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      </div>
      <SheetBlock title="Skills">{resume.skills.map(toRow)}</SheetBlock>
      <SheetBlock title="Projects">{resume.projects.map(toRow)}</SheetBlock>
      <SheetBlock title="Education">
        <SheetRow label="College">
          {education.school}
          <br />
          {education.degree}
          <br />
          Expected graduation: {education.expectedGraduation}
        </SheetRow>
        {resume.previousSchools.map(toRow)}
      </SheetBlock>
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
