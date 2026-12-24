import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { portfolio } from "@/content/portfolio";

function RecordList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;

  return (
    <div>
      <h3 className="text-lg font-bold">{title}</h3>
      <ul className="mt-3 space-y-2 text-muted">
        {items.map((item) => (
          <li key={item}>
            <Text>{item}</Text>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted">{label}</dt>
      <dd className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
        <Text>{value}</Text>
      </dd>
    </div>
  );
}

export function Education() {
  const { degree, school, academicYear, expectedGraduation, achievements, certifications } =
    portfolio.education;
  const hasRecords = achievements.length + certifications.length > 0;

  return (
    <Section id="education" title="Education">
      <div className="grid items-center gap-8 rounded-3xl bg-surface p-7 shadow-card sm:p-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div>
          <h3 className="text-2xl font-bold sm:text-3xl">{degree}</h3>
          <p className="mt-3 text-lg text-muted">{school}</p>
        </div>
        <dl className="flex flex-wrap gap-x-12 gap-y-5 border-t border-line pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
          <Fact label="Academic year" value={academicYear} />
          <Fact label="Expected graduation" value={expectedGraduation} />
        </dl>
      </div>
      {hasRecords && (
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          <RecordList title="Academic achievements" items={achievements} />
          <RecordList title="Certifications" items={certifications} />
        </div>
      )}
    </Section>
  );
}
