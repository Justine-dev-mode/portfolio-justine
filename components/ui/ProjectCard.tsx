
import Image from "next/image";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export default function ProjectCard({
  project,
  onSelect,
}: ProjectCardProps) {
  const preview = project.images?.[0];

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="group flex w-full flex-col overflow-hidden rounded-xl border border-border bg-surface text-left transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-surface-hover"
    >
      {/* Project Image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden p-3 pb-0">
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg bg-surface-hover">
          {preview ? (
            <Image
              src={preview}
              alt={`${project.title} project preview`}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 text-muted">
              <ImageIcon size={28} strokeWidth={1.2} />
              <span className="text-[10px] tracking-widest">
                PROJECT PREVIEW
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Project Information */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-medium text-foreground">
            {project.title}
          </h3>

          <ArrowUpRight
            size={16}
            className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          />
        </div>

        <p className="mt-2 text-xs leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full bg-surface-hover px-2.5 py-1 text-[10px] text-foreground/80"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}
