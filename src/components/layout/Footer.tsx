import { container } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { portfolio } from "@/content/portfolio";
import { navLinks } from "@/lib/site";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  const { name, title } = portfolio.profile;

  return (
    <footer className="border-t border-line bg-surface py-12">
      <div className={container}>
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div>
            <p className="font-display text-xl font-bold">
              <Text>{name}</Text>
            </p>
            <p className="mt-1 text-muted">{title}</p>
          </div>
          <SocialLinks />
        </div>
        <nav aria-label="Footer" className="mt-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-block py-2 font-medium hover:text-accent">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-8 text-sm text-muted">
          © {new Date().getFullYear()} <Text>{name}</Text>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
