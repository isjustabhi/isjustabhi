import { About } from "@/components/sections/About";
import { Awards } from "@/components/sections/Awards";
import { Expertise } from "@/components/sections/Expertise";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About Abhiram Varma, applied AI engineer, data scientist, and computational researcher.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <About />
      <Expertise />
      <Awards />
    </>
  );
}
