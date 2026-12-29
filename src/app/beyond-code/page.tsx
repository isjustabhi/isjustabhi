import { Container } from "@/components/ui/Container";
import { interests } from "@/data/interests";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Beyond the code",
  description: "Badminton, hiking, and the rest of Abhi off the laptop.",
  alternates: { canonical: "/beyond-code" },
};

export default function BeyondCodePage() {
  return (
    <div className="py-20">
      <Container>
        <p className="text-[11px] uppercase tracking-[0.22em] text-mist-faint">Beyond the code</p>
        <h1 className="display mt-4 max-w-3xl text-4xl text-mist sm:text-6xl">
          Court, trail, then back to the work.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-mist-muted">
          I play badminton, hike, and spend time outdoors. The research direction is AI that can
          help people live healthier, longer lives.
        </p>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {interests.map((interest) => (
            <article key={interest.id} className="border-t border-ink-line pt-6">
              <h2 className="text-2xl text-mist">{interest.title}</h2>
              <p className="mt-3 text-mist-muted">{interest.line}</p>
              <div className="mt-5 space-y-4 text-[16px] leading-7 text-mist-muted">
                {interest.story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}
