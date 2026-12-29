import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { interests } from "@/data/interests";
import Link from "next/link";

export function BeyondCode() {
  return (
    <section id="beyond" className="scroll-mt-24 border-b border-ink-line py-16">
      <Container>
        <SectionHeading
          eyebrow="Beyond the code"
          title="Badminton, hiking, and a clearer head."
          description="The long work is AI for human healthspan. The reset is a court or a trail."
        />
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {interests.map((interest) => (
            <article key={interest.id} className="border-t border-ink-line pt-5">
              <h3 className="text-xl text-mist">{interest.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist-muted">{interest.line}</p>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-mist-muted">
                {interest.story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
        <Link
          href="/beyond-code"
          className="mt-8 inline-block text-sm text-signal underline-offset-4 hover:underline"
        >
          More beyond the code
        </Link>
      </Container>
    </section>
  );
}
