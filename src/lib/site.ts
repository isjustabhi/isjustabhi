import { profile } from "@/data/profile";

export const site = {
  name: "isjustabhi",
  title: "Abhi, Applied AI Engineer, Data Scientist, Computational Researcher",
  description: `${profile.headline}. ${profile.heroLine}`,
  url: "https://isjustabhi.com",
  ogImage: "/og.png",
};

export const navItems = [
  { href: "/", label: "Home", id: "home" },
  { href: "/about", label: "About", id: "about" },
  { href: "/projects", label: "Work", id: "work" },
  { href: "/experience", label: "Experience", id: "experience" },
  { href: "/research", label: "Research", id: "research" },
  { href: "/beyond-code", label: "Beyond", id: "beyond" },
  { href: "/contact", label: "Contact", id: "contact" },
];
