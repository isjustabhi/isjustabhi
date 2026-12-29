import type { Project } from "@/data/projects";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  featured?: boolean;
  index?: number;
  variant?: "figure" | "row";
}) {
  const number = index !== undefined ? String(index + 1).padStart(2, "0") : String(project.year);

  return (
    <article
      id={project.slug}
      className="grid gap-4 border-t border-ink-line py-6 sm:grid-cols-[56px_1fr_auto] sm:gap-8"
    >
      <p className="pt-1 text-sm text-mist-faint">{number}</p>
      <div>
        <h3 className="text-xl text-mist sm:text-2xl">{project.title}</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mist-muted">{project.positioning}</p>
        <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-mist-faint">
          {project.year} · {project.status.replace("-", " ")} ·{" "}
          {project.collaborative ? "Team" : "Individual"}
        </p>
        <p className="mt-2 text-sm text-mist-muted">{project.tech.slice(0, 5).join("  ·  ")}</p>
      </div>
      <div className="flex flex-wrap items-start gap-x-5 gap-y-2 text-sm sm:flex-col sm:items-end sm:text-right">
        {project.caseStudy ? (
          <Link href={project.caseStudy} className="inline-flex items-center gap-1 text-signal">
            Case study <ArrowUpRight size={14} />
          </Link>
        ) : null}
        {project.github ? (
          <a href={project.github} target="_blank" rel="noreferrer" className="text-mist-muted hover:text-mist">
            GitHub
          </a>
        ) : (
          <span className="text-mist-faint">Private</span>
        )}
        {project.demo ? (
          <a href={project.demo} target="_blank" rel="noreferrer" className="text-mist-muted hover:text-mist">
            Live
          </a>
        ) : null}
      </div>
    </article>
  );
}
