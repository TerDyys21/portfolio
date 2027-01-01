import { ImagePlus } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/content/types";
import { ClinicLogo } from "./ClinicLogo";
import { SenasLogo } from "./SenasLogo";

const backgrounds: Record<Project["artwork"], string> = {
  senas: "", // The round logo stands on the card itself.
  clinic: "bg-(--clinic-panel)",
  empty: "bg-sunken",
};

type ArtworkProps = Pick<Project, "artwork"> & { compact?: boolean };

function Artwork({ artwork, compact }: ArtworkProps) {
  if (artwork === "senas") {
    return <SenasLogo className={`w-auto ${compact ? "h-[94%] drop-shadow-sm" : "h-[80%] drop-shadow-lg"}`} />;
  }
  if (artwork === "clinic") return <ClinicLogo compact={compact} />;
  return <ImagePlus className="size-1/4 max-w-10 text-muted" aria-hidden />;
}

type ProjectMediaProps = {
  project: Project;
  sizes: string;
  compact?: boolean;
  className?: string;
};

/** Shows the project's screenshot, or built-in artwork until one is added. */
export function ProjectMedia({ project, sizes, compact, className = "" }: ProjectMediaProps) {
  return (
    <div
      className={`relative grid place-items-center overflow-hidden ${backgrounds[project.artwork]} ${className}`}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes={sizes}
          className="object-cover object-top"
        />
      ) : (
        // Absolute so the artwork's height follows the frame instead of stretching it.
        <div className="absolute inset-0 grid place-items-center">
          <Artwork artwork={project.artwork} compact={compact} />
        </div>
      )}
    </div>
  );
}
