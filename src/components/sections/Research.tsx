"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { publications } from "@/data/publications";
import { copyText } from "@/lib/utils";
import { useState } from "react";

export function Research() {
  const [copied, setCopied] = useState<string | null>(null);

  return (
    <section id="research" className="py-16">
      <Container>
        <SectionHeading
          eyebrow="Research"
          title="Three works, with citations you can copy."
          description={`Google Scholar snapshot: ${profile.scholarMetrics.publications} publications, ${profile.scholarMetrics.citations} citations, h-index ${profile.scholarMetrics.hIndex}.`}
        />
        <div className="mt-10">
          {publications.map((pub) => (
            <article key={pub.id} className="border-t border-ink-line py-8">
              <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-mist-faint">
                <span>{pub.year}</span>
                <span>{pub.type}</span>
                {pub.featured ? <span>Featured</span> : null}
              </div>
              <h3 className="display mt-3 max-w-4xl text-2xl text-mist">{pub.title}</h3>
              <p className="mt-2 text-sm text-mist-muted">{pub.authors.join(", ")}</p>
              <p className="mt-2 text-sm text-mist">{pub.venue}</p>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mist-muted">{pub.abstract}</p>
              <div className="mt-5 flex flex-wrap gap-4 text-sm">
                {pub.arxiv ? (
                  <a href={pub.arxiv} className="text-signal" target="_blank" rel="noreferrer">
                    arXiv
                  </a>
                ) : null}
                {pub.doi ? (
                  <a
                    href={`https://doi.org/${pub.doi}`}
                    className="text-mist-muted hover:text-signal"
                    target="_blank"
                    rel="noreferrer"
                  >
                    DOI
                  </a>
                ) : null}
                <button
                  type="button"
                  className="text-mist-muted hover:text-signal"
                  onClick={async () => {
                    await copyText(pub.citation);
                    setCopied(pub.id);
                    window.setTimeout(() => setCopied(null), 1800);
                  }}
                >
                  {copied === pub.id ? "Copied" : "Copy citation"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
