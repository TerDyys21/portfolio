import {
  BookOpen,
  Cpu,
  HeartHandshake,
  Microscope,
  Presentation,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { portfolio } from "@/content/portfolio";
import type { ActivityEntry, ActivityIcon } from "@/content/types";

const icons: Record<ActivityIcon, LucideIcon> = {
  academic: BookOpen,
  team: Users,
  research: Microscope,
  technical: Cpu,
  seminar: Presentation,
  volunteer: HeartHandshake,
};

function Entry({ title, organization, date, description }: ActivityEntry) {
  return (
    <li>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h4 className="font-display text-lg font-bold">
          <Text>{title}</Text>
        </h4>
        {date && (
          <p className="text-sm text-muted">
            <Text>{date}</Text>
          </p>
        )}
      </div>
      {organization && (
        <p className="font-medium">
          <Text>{organization}</Text>
        </p>
      )}
      {description && (
        <p className="mt-1 text-muted">
          <Text>{description}</Text>
        </p>
      )}
    </li>
  );
}

export function Experience() {
  const groups = portfolio.activities.filter((group) => group.entries.length > 0);

  return (
    <Section id="experience" title="Experience and activities">
      <div className="divide-y divide-line border-y border-line">
        {groups.map(({ title, icon, entries }) => {
          const Icon = icons[icon];
          return (
            <div key={title} className="grid gap-4 py-7 md:grid-cols-[18rem_1fr] md:gap-10">
              <h3 className="flex items-start gap-3 text-lg font-bold">
                <Icon size={22} aria-hidden className="shrink-0 text-accent" />
                {title}
              </h3>
              <ul className="space-y-6">
                {entries.map((entry) => (
                  <Entry key={entry.title} {...entry} />
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
