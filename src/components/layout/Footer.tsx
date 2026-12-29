import { profile } from "@/data/profile";
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-ink-line bg-ink-muted">
      <div className="mx-auto flex max-w-site flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-3">
          <span className="relative h-7 w-7 overflow-hidden rounded-full border border-ink-line">
            <Image
              src={profile.portrait}
              alt=""
              fill
              sizes="28px"
              className="object-cover object-[center_12%]"
            />
          </span>
          <p className="text-sm text-mist-muted">{profile.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-mist-muted">
          <Link href="/about" className="hover:text-mist">
            About
          </Link>
          <Link href="/projects" className="hover:text-mist">
            Work
          </Link>
          <Link href="/experience" className="hover:text-mist">
            Experience
          </Link>
          <Link href="/research" className="hover:text-mist">
            Research
          </Link>
          <Link href="/writing" className="hover:text-mist">
            Writing
          </Link>
          <Link href="/beyond-code" className="hover:text-mist">
            Beyond
          </Link>
          <Link href="/contact" className="hover:text-mist">
            Contact
          </Link>
          <a href={profile.links.lsch} target="_blank" rel="noreferrer" className="hover:text-mist">
            Lab
          </a>
          <a
            href={profile.links.githubPages}
            target="_blank"
            rel="noreferrer"
            className="hover:text-mist"
          >
            GitHub Pages
          </a>
        </div>
      </div>
    </footer>
  );
}
