import { Button } from "@/components/ui/Button";
import { Portrait } from "@/components/ui/Portrait";
import { profile } from "@/data/profile";
import Link from "next/link";

const paths = [
  {
    href: "/projects",
    label: "Work",
    line: "RAG systems, research tools, and pipelines.",
  },
  {
    href: "/experience",
    label: "Experience",
    line: "Full-time Scientific Analyst at LSCH.",
  },
  {
    href: "/research",
    label: "Research",
    line: "Three works, including IEEE and PsyArXiv.",
  },
];

export function Hero() {
  return (
    <section id="home">
      <div className="mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-site flex-col justify-center px-5 py-12 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(240px,360px)_1fr] lg:gap-14">
          <Portrait
            priority
            className="mx-auto aspect-[5/4] w-full max-w-[360px] lg:mx-0 lg:aspect-[4/5] lg:max-w-none"
          />
          <div>
            <p className="text-sm font-medium text-mist-muted">{profile.headline}</p>
            <h1 className="display mt-3 text-5xl text-mist sm:text-6xl">Hi, I&apos;m Abhi.</h1>
            <p className="mt-3 text-lg text-mist">{profile.professionalName}</p>
            <p className="mt-1 text-sm text-mist-muted">
              {profile.officialTitle} · {profile.employment} ·{" "}
              <a
                href={profile.links.lsch}
                target="_blank"
                rel="noreferrer"
                className="text-signal underline-offset-4 hover:underline"
              >
                {profile.labName}
              </a>
              , University of Arizona
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist-muted">{profile.heroLine}</p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist-muted">{profile.mission}</p>
            <p className="mt-5 text-sm text-mist-faint">
              {profile.location} · M.S. Data Science, GPA 4.0 · {profile.scholarMetrics.publications}{" "}
              publications
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/projects">See the work</Button>
              <Button href="/about" variant="secondary">
                About me
              </Button>
              <Button href={profile.links.appointment} variant="ghost" external>
                Book time
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-12 grid gap-4 border-t border-ink-line pt-8 md:grid-cols-3">
          {paths.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl border border-ink-line bg-ink-surface px-5 py-4 transition hover:border-mist/30"
            >
              <p className="text-sm font-medium text-mist">{item.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist-muted">{item.line}</p>
            </Link>
          ))}
        </div>
        <p className="mt-6 text-sm text-mist-muted">
          Also on{" "}
          <a
            href={profile.links.githubPages}
            target="_blank"
            rel="noreferrer"
            className="text-signal underline-offset-4 hover:underline"
          >
            GitHub Pages
          </a>
        </p>
      </div>
    </section>
  );
}
