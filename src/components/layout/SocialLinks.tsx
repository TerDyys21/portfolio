import { Mail } from "lucide-react";
import { GithubIcon, FacebookIcon } from "@/components/ui/BrandIcons";
import { portfolio } from "@/content/portfolio";

const { githubUrl, facebookUrl, email } = portfolio.profile;

const links = [
  { label: "GitHub", href: githubUrl, Icon: GithubIcon },
  { label: "Facebook", href: facebookUrl, Icon: FacebookIcon },
  { label: "Email", href: email && `mailto:${email}`, Icon: Mail },
];

const shape = "grid size-11 place-items-center rounded-lg border";

export function SocialLinks() {
  return (
    <ul className="flex gap-2">
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          {href ? (
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
              className={`${shape} border-line bg-surface text-ink transition-colors hover:border-accent hover:text-accent`}
            >
              <Icon size={20} />
            </a>
          ) : (
            <span
              role="img"
              aria-label={`${label} link not added yet`}
              title={`${label} link not added yet`}
              className={`${shape} border-dashed border-muted/50 text-muted`}
            >
              <Icon size={20} />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
