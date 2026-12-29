import { Container } from "@/components/ui/Container";
import { Portrait } from "@/components/ui/Portrait";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="py-16">
      <Container className="grid gap-10 lg:grid-cols-[280px_1fr] lg:items-start">
        <div>
          <Portrait className="aspect-[4/5] w-full max-w-[280px]" />
          <p className="mt-4 text-sm text-mist-muted">{profile.location}</p>
          <p className="mt-1 text-sm text-mist-faint">
            {profile.officialTitle} · {profile.employment}
          </p>
          <div className="mt-3 flex flex-col gap-1 text-sm">
            <a
              href={profile.links.lsch}
              target="_blank"
              rel="noreferrer"
              className="text-signal underline-offset-4 hover:underline"
            >
              Lab site
            </a>
            <a
              href={profile.links.lschPeople}
              target="_blank"
              rel="noreferrer"
              className="text-mist-muted underline-offset-4 hover:underline"
            >
              Lab people
            </a>
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="About" title="Research that has to hold up." />
          <div className="mt-6 space-y-4 text-[16px] leading-7 text-mist-muted">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              {profile.labMission}{" "}
              <a
                href={profile.links.lsch}
                target="_blank"
                rel="noreferrer"
                className="text-signal underline-offset-4 hover:underline"
              >
                relationshipshealth.com
              </a>
            </p>
            <p>
              Earlier, as a Graduate Research Assistant, I worked in{" "}
              <a
                href={profile.links.mithra}
                target="_blank"
                rel="noreferrer"
                className="text-signal underline-offset-4 hover:underline"
              >
                MITHRA Lab
              </a>{" "}
              under Dr. Rozhin Yasaei.
            </p>
          </div>
          <dl className="mt-10 grid gap-6 border-t border-ink-line pt-8 sm:grid-cols-3">
            {profile.education.map((item) => (
              <div key={item.degree}>
                <dt className="text-[11px] uppercase tracking-[0.18em] text-mist-faint">
                  {item.period}
                </dt>
                <dd className="mt-2 text-mist">{item.degree}</dd>
                <dd className="mt-1 text-sm text-mist-muted">{item.institution}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
