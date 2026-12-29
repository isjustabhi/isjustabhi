import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups } from "@/data/skills";

export function Expertise() {
  return (
    <section id="expertise" className="border-t border-ink-line py-16">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="Capability, shown through evidence."
          description="Each item points to work on the updated resume."
        />
        <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <article key={group.id} className="border-t border-ink-line pt-5">
              <h3 className="text-lg font-semibold text-mist">{group.title}</h3>
              <ul className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <p className="text-sm font-medium text-mist">{item.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-mist-muted">{item.evidence}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
