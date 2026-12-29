import { AskAbhiram } from "@/components/assistant/AskAbhiram";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { profile } from "@/data/profile";

const links = [
  { label: "GitHub", href: profile.links.github },
  { label: "GitHub Pages", href: profile.links.githubPages },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "Google Scholar", href: profile.links.scholar },
  { label: "Medium", href: profile.links.medium },
  { label: "UA Psychology", href: profile.links.university },
  { label: "LSCH lab", href: profile.links.lsch },
  { label: "MITHRA Lab", href: profile.links.mithra },
];

export function Contact() {
  return (
    <section id="contact" className="py-16">
      <Container>
        <p className="text-[11px] uppercase tracking-[0.22em] text-mist-faint">Contact</p>
        <h1 className="display mt-4 max-w-3xl text-4xl text-mist sm:text-5xl">
          Collaborations, roles, and a conversation.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist-muted">
          Open to applied AI, data science, and computational research roles where systems meet
          real data and real people.
        </p>
        <a
          href={`mailto:${profile.emails.professional}`}
          className="mt-8 block break-all text-2xl text-mist transition-colors hover:text-signal sm:text-3xl"
        >
          {profile.emails.professional}
        </a>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={profile.links.appointment} external>
            Book an appointment
          </Button>
          <Button href={profile.links.linkedin} variant="secondary" external>
            LinkedIn
          </Button>
          <Button href={profile.links.github} variant="ghost" external>
            GitHub
          </Button>
          <Button href={profile.links.resume} variant="ghost">
            Resume
          </Button>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="border-b border-ink-line pb-1 text-mist-muted hover:text-mist"
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="mt-14">
          <AskAbhiram />
        </div>
      </Container>
    </section>
  );
}
