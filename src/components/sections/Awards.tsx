import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { awards, certifications } from "@/data/awards";

export function Awards() {
  return (
    <section id="awards" className="border-t border-ink-line py-16">
      <Container>
        <SectionHeading eyebrow="Recognition" title="Awards and certifications." />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {awards.map((award) => (
            <article key={award.id} className="border-t border-ink-line pt-5">
              <p className="text-xs uppercase tracking-[0.18em] text-mist-faint">{award.year}</p>
              <h3 className="mt-2 text-lg text-mist">{award.title}</h3>
              <p className="mt-1 text-sm text-mist-muted">{award.org}</p>
              <p className="mt-3 text-sm leading-relaxed text-mist-muted">{award.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {certifications.map((cert) => (
            <a
              key={cert.id}
              href={cert.href}
              target="_blank"
              rel="noreferrer"
              className="border-t border-ink-line py-4 hover:text-signal"
            >
              <p className="text-sm text-mist">{cert.title}</p>
              <p className="mt-1 text-xs text-mist-faint">{cert.org}</p>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
