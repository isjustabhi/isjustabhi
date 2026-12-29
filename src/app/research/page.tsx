import { Research } from "@/components/sections/Research";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Research",
  description: "Publications by Abhiram Varma Nandimandalam.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return <Research />;
}
