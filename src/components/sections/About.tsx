import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { portfolio } from "@/content/portfolio";

export function About() {
  const { paragraphs, highlights } = portfolio.about;
  const [lead, ...rest] = paragraphs;

  return (
    <Section id="about" title="About me">
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <p className="font-display text-xl leading-normal font-medium sm:text-2xl sm:leading-normal">
          <Text>{lead}</Text>
        </p>
        <div className="space-y-4 text-muted lg:pt-1">
          {rest.map((paragraph) => (
            <p key={paragraph}>
              <Text>{paragraph}</Text>
            </p>
          ))}
        </div>
      </div>
      <dl className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map(({ title, text }) => (
          <div key={title} className="border-t-2 border-accent pt-4">
            <dt className="font-display text-lg font-bold">{title}</dt>
            <dd className="mt-2 text-muted">
              <Text>{text}</Text>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
