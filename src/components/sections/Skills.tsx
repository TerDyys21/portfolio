import {
  AppWindow,
  Blocks,
  CodeXml,
  Database,
  Lightbulb,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { portfolio } from "@/content/portfolio";
import type { SkillCategory, SkillIcon } from "@/content/types";

const icons: Record<SkillIcon, LucideIcon> = {
  languages: CodeXml,
  frontend: AppWindow,
  backend: Server,
  database: Database,
  frameworks: Blocks,
  tools: Wrench,
  other: Lightbulb,
};

function SkillCard({ title, icon, skills, isLead }: SkillCategory & { isLead: boolean }) {
  const Icon = icons[icon];

  return (
    <li
      className={`rounded-2xl bg-surface p-6 shadow-card ${
        isLead
          ? "flex flex-col justify-between gap-10 sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:p-8"
          : "lg:last:col-span-2"
      }`}
    >
      <h3 className="flex items-center gap-3 text-lg font-bold">
        <Icon size={22} aria-hidden className="shrink-0 text-accent" />
        {title}
      </h3>
      <ul
        className={
          isLead
            ? "font-display text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl sm:leading-tight"
            : "mt-4 flex flex-wrap gap-2"
        }
      >
        {skills.map(({ name, level }) => (
          <li key={name} className={isLead ? "" : "rounded-md bg-sunken px-3 py-1.5 font-medium"}>
            <Text>{name}</Text>
            {level && (
              <span className={`block text-sm font-normal text-muted ${isLead ? "tracking-normal" : ""}`}>
                {level}
              </span>
            )}
          </li>
        ))}
      </ul>
    </li>
  );
}

/** The first category is the large card, so keep the strongest one first in portfolio.ts. */
export function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr]">
        {portfolio.skills.map((category, index) => (
          <SkillCard key={category.title} {...category} isLead={index === 0} />
        ))}
      </ul>
    </Section>
  );
}
