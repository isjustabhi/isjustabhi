import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="py-16">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Roles, then the work underneath."
          description="Drawn from the updated resume. Metrics stay attributed to that source."
        />
        <div className="mt-10">
          {experience.map((item) => (
            <article
              key={item.id}
              className="grid gap-6 border-t border-ink-line py-8 lg:grid-cols-[200px_1fr]"
            >
              <div>
                <p className="text-sm text-mist">
                  {item.start} to {item.end}
                </p>
                {item.employment ? (
                  <p className="mt-1 text-sm text-signal">{item.employment}</p>
                ) : null}
                <p className="mt-2 text-sm text-mist-muted">{item.location}</p>
                {item.supervisor ? (
                  <p className="mt-3 text-xs leading-relaxed text-mist-faint">{item.supervisor}</p>
                ) : null}
              </div>
              <div>
                <h3 className="text-xl text-mist">{item.role}</h3>
                <p className="mt-1 text-sm text-mist-muted">{item.organization}</p>
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mist-muted">
                  {item.summary}
                </p>
                <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-mist-muted">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-block text-sm text-signal underline-offset-4 hover:underline"
                  >
                    {item.linkLabel ?? "Lab site"}
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
