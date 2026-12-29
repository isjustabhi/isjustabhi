import { ProjectCard } from "@/components/projects/ProjectCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { selectedProjects, signatureProjects } from "@/data/projects";
import Link from "next/link";

export function SelectedWork() {
  const rest = selectedProjects.filter((project) => project.tier !== "signature");

  return (
    <section id="work" className="scroll-mt-24 border-b border-ink-line py-16">
      <Container>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title="Systems, pipelines, and research tools."
            description="PersonaeAI, the systematic review processor, and LLM-HyPZ lead. Lab software follows."
          />
          <Link href="/projects" className="text-sm text-mist-muted underline-offset-4 hover:underline">
            All projects
          </Link>
        </div>
        <div className="space-y-4">
          {signatureProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} variant="figure" />
          ))}
        </div>
        <div className="mt-10">
          {rest.map((project) => (
            <ProjectCard key={project.slug} project={project} variant="row" />
          ))}
        </div>
      </Container>
    </section>
  );
}
