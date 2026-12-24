import { Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { GithubIcon, FacebookIcon } from "@/components/ui/BrandIcons";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { portfolio } from "@/content/portfolio";
import { ContactForm } from "./ContactForm";

const { email, phone, location, githubUrl, facebookUrl } = portfolio.profile;

const withoutProtocol = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

type DetailProps = { icon: ReactNode; label: string; text: string; href?: string };

function Detail({ icon, label, text, href }: DetailProps) {
  const isExternal = href?.startsWith("http");

  return (
    <div className="flex gap-4">
      <dt className="mt-0.5 text-accent">
        {icon}
        <span className="sr-only">{label}</span>
      </dt>
      <dd className="min-w-0 break-words">
        {href ? (
          <a
            href={href}
            className="font-medium underline decoration-line decoration-2 underline-offset-4 hover:text-accent hover:decoration-accent"
            {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
          >
            {text}
          </a>
        ) : (
          <Text>{text}</Text>
        )}
      </dd>
    </div>
  );
}

export function Contact() {
  return (
    <Section
      id="contact"
      title="Contact"
      intro="Have an OJT opening, or a question about one of my projects? Send me a message."
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <dl className="space-y-5 text-lg">
          <Detail
            icon={<Mail size={22} aria-hidden />}
            label="Email"
            text={email || "[Your professional email]"}
            href={email && `mailto:${email}`}
          />
          {phone && (
            <Detail
              icon={<Phone size={22} aria-hidden />}
              label="Phone"
              text={phone}
              href={`tel:${phone.replace(/[^+\d]/g, "")}`}
            />
          )}
          <Detail icon={<MapPin size={22} aria-hidden />} label="Location" text={location} />
          <Detail
            icon={<GithubIcon size={22} />}
            label="GitHub"
            text={githubUrl ? withoutProtocol(githubUrl) : "[Your GitHub profile link]"}
            href={githubUrl}
          />
          <Detail
            icon={<FacebookIcon size={22} />}
            label="Facebook"
            text={facebookUrl ? withoutProtocol(facebookUrl) : "[Your Facebook profile link]"}
            href={facebookUrl}
          />
        </dl>
        <ContactForm recipient={email} endpoint={process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? ""} />
      </div>
    </Section>
  );
}
