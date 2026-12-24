import type { ReactNode } from "react";
import { Reveal } from "./Motion";

type SectionProps = {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
};

export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export function Section({ id, title, intro, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-14 sm:scroll-mt-[-1.5rem] sm:py-20">
      <div className={container}>
        <div className="mb-10 max-w-2xl sm:mb-12">
          <h2 id={`${id}-title`} className="text-[2.1rem] font-extrabold sm:text-5xl">
            {title}
          </h2>
          {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
        </div>
        <Reveal>{children}</Reveal>
      </div>
    </section>
  );
}
